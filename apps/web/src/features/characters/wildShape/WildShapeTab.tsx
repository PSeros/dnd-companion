import type { CharacterView, WildShapeView } from '@dnd/application';
import { type DerivedSheet, type Monster, transformationCost, WILD_SHAPE_POOL_ID } from '@dnd/domain';
import { Ban, Clock, PawPrint } from 'lucide-react';
import type { Route } from 'next';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { MonsterTraitList } from '../../compendium/components/MonsterTraitList';
import { AddCreatureDialog } from '../creatures/AddCreatureDialog';
import { CREATURE_PRIMARY_ACTION } from '../creatures/creatureActionStyles';
import { CreatureActions, CREATURE_SECTIONS, CreatureGallery, CreatureListHeader } from '../creatures/CreatureGallery';
import { SHEET_PARAM, SHEET_TABS } from '../sheet/sheetPresenter';
import { UsePips } from '../sheet/UsePips';
import { ChangeButton } from '../spells/ChangeButton';
import { formTile, limitsModel, shapedAbilities, shapedSkills } from './wildShapePresenter';

/** Gestalten als Liste, rechts die gewählte; verwandelt die Ansicht mit Attributen */
export function WildShapeTab(props: { readonly view: CharacterView; readonly selectedFormId: string | null }) {
  const { view } = props;
  const { wildShape, sheet } = view;
  if (wildShape === null || sheet === null) {
    return null;
  }
  const header = <FormsHeader view={view} wildShape={wildShape} />;
  return (
    <div className="space-y-4">
      <WildShapeStatus view={view} wildShape={wildShape} sheet={sheet} />
      {wildShape.active === null ? (
        <FormGallery view={view} wildShape={wildShape} selectedFormId={props.selectedFormId} header={header} />
      ) : (
        <>
          {header}
          <ShapedView view={view} wildShape={wildShape} sheet={sheet} />
        </>
      )}
    </div>
  );
}

function usesOf(sheet: DerivedSheet) {
  return sheet.resources.find(({ pool }) => pool.id === WILD_SHAPE_POOL_ID) ?? null;
}

function WildShapeStatus(props: {
  readonly view: CharacterView;
  readonly wildShape: WildShapeView;
  readonly sheet: DerivedSheet;
}) {
  const t = useTranslations();
  const { wildShape, view } = props;
  const uses = usesOf(props.sheet);
  const limits = limitsModel(wildShape.limits, t);
  return (
    <div className="flex flex-wrap gap-2.5">
      {uses !== null && (
        <StatusBox label={t('characters.wildShape.uses')}>
          <UsePips
            characterId={view.character.id}
            target={{ kind: 'pool', poolId: uses.pool.id }}
            label={t('characters.wildShape.uses')}
            remaining={uses.remaining}
            maximum={uses.pool.maximum}
          />
          <span className="font-semibold text-heading tabular-nums">
            {t('characters.wildShape.count', { count: uses.remaining, limit: uses.pool.maximum })}
          </span>
        </StatusBox>
      )}
      <StatusBox label={t('characters.wildShape.duration')}>
        <Clock aria-hidden className="size-4 text-muted-foreground" />
        <span className="font-semibold text-heading">
          {t('characters.wildShape.hours', { hours: wildShape.limits.hours })}
        </span>
      </StatusBox>
      <StatusBox label={t('characters.wildShape.allowed')}>
        <span className="font-semibold text-heading">{limits.challenge}</span>
        {limits.forbidden.map((movement) => (
          <span
            key={movement}
            className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs text-muted-foreground"
          >
            <Ban aria-hidden className="size-3" />
            {t('characters.wildShape.forbidden', { movement })}
          </span>
        ))}
        {wildShape.creatures === 'anyCreature' && (
          <span className="rounded-full border border-buff-border px-2 py-0.5 text-xs text-buff-foreground">
            {t('characters.wildShape.anyCreature')}
          </span>
        )}
      </StatusBox>
    </div>
  );
}

function StatusBox(props: { readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="min-w-40 flex-1 rounded-2xl border bg-card px-4 py-3">
      <p className="text-[11px] tracking-wider text-muted-foreground uppercase">{props.label}</p>
      <div className="mt-1.5 flex flex-wrap items-center gap-2">{props.children}</div>
    </div>
  );
}

/** 2014 Favoriten ohne Obergrenze, 2024 bekannte Gestalten bis zur Obergrenze */
function FormsHeader(props: { readonly view: CharacterView; readonly wildShape: WildShapeView }) {
  const t = useTranslations();
  const { view, wildShape } = props;
  const known = wildShape.limits.knownForms;
  return (
    <CreatureListHeader
      label={t(known === null ? 'characters.wildShape.favorites' : 'characters.wildShape.known')}
      count={
        known === null
          ? wildShape.forms.length
          : t('characters.wildShape.count', { count: wildShape.forms.length, limit: known })
      }
    >
      <AddCreatureDialog
        characterId={view.character.id}
        target="wildShape"
        options={wildShape.options.map((option) => formTile(option, { t, rules: wildShape }))}
        rememberedIds={wildShape.forms.map((form) => form.id)}
        limit={known}
      />
    </CreatureListHeader>
  );
}

function FormGallery(props: {
  readonly view: CharacterView;
  readonly wildShape: WildShapeView;
  readonly selectedFormId: string | null;
  readonly header: ReactNode;
}) {
  const t = useTranslations();
  const { view, wildShape } = props;
  return (
    <CreatureGallery
      header={props.header}
      forms={wildShape.forms}
      selectedId={props.selectedFormId}
      label={t('characters.wildShape.forms')}
      empty={t('characters.wildShape.noForms')}
      hrefOf={(id) => formHref(view.character.id, id)}
      tileOf={(monster) => formTile(monster, { t, rules: wildShape })}
      actionsOf={(form) => (
        <FormActions
          view={view}
          formId={form.id}
          monster={form.monster}
          cost={form.monster === null ? 1 : transformationCost(form.monster, wildShape)}
        />
      )}
    />
  );
}

function formHref(characterId: string, formId: string): Route {
  const query = new URLSearchParams({ [SHEET_PARAM.tab]: SHEET_TABS.wildShape, [SHEET_PARAM.form]: formId });
  return `/characters/${characterId}?${query.toString()}` as Route;
}

function FormActions(props: {
  readonly view: CharacterView;
  readonly formId: string;
  readonly monster: Monster | null;
  readonly cost: number;
}) {
  const t = useTranslations('characters.wildShape');
  const { view, monster } = props;
  const uses = view.sheet === null ? null : usesOf(view.sheet);
  return (
    <CreatureActions
      characterId={view.character.id}
      monster={monster}
      removeRequest={{ kind: 'wildShape', change: { kind: 'removeForm', formId: props.formId } }}
    >
      {monster !== null && (
        <ChangeButton
          characterId={view.character.id}
          request={{ kind: 'wildShape', change: { kind: 'transform', formId: props.formId } }}
          disabled={uses !== null && uses.remaining < props.cost}
          className={CREATURE_PRIMARY_ACTION}
        >
          <PawPrint aria-hidden className="size-4.5" />
          {t('transform')}
          {props.cost > 1 && <span className="text-xs font-normal">· {t('cost', { count: props.cost })}</span>}
        </ChangeButton>
      )}
    </CreatureActions>
  );
}

function ShapedView(props: {
  readonly view: CharacterView;
  readonly wildShape: WildShapeView;
  readonly sheet: DerivedSheet;
}) {
  const t = useTranslations();
  const { view, wildShape, sheet } = props;
  const monster = wildShape.active?.monster ?? null;
  const remaining = usesOf(sheet)?.remaining ?? Number.POSITIVE_INFINITY;
  const others = wildShape.forms.flatMap(({ id, monster: other }) =>
    other === null || id === wildShape.active?.shape.formId ? [] : [{ id, monster: other }],
  );
  return (
    <div className="flex flex-wrap items-start gap-4">
      <div className="min-w-0 flex-[1_1_20rem] space-y-4">
        <section className="rounded-2xl border bg-card p-5">
          <h2 className="mb-3 font-display text-lg font-semibold text-primary">
            {t('characters.wildShape.attributes')}
          </h2>
          <dl className="grid grid-cols-3 gap-2 text-center">
            {shapedAbilities(sheet).map((ability) => (
              <div
                key={ability.ability}
                className={cn('rounded-xl border p-2', ability.fromForm && 'border-buff-border bg-secondary/40')}
              >
                <dt
                  className="flex items-center justify-center gap-1 text-[11px] font-semibold tracking-wider text-muted-foreground"
                  title={t(`attributes.${ability.ability}`)}
                >
                  {t(`characters.abilityShort.${ability.ability}`)}
                  {ability.fromForm && (
                    <PawPrint
                      role="img"
                      aria-label={t('characters.wildShape.fromForm')}
                      className="size-3 text-buff-foreground"
                    />
                  )}
                </dt>
                <dd className="text-xl font-semibold text-heading">{ability.modifier}</dd>
                <dd className="text-xs text-muted-foreground">
                  {ability.score} ·{' '}
                  <span className={ability.saveProficient ? 'font-semibold text-buff-foreground' : undefined}>
                    {t('characters.sheet.save', { value: ability.save })}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>
        {monster !== null && (
          <section className="rounded-2xl border bg-card p-5">
            <h2 className="mb-3 font-display text-lg font-semibold text-primary">{t('characters.wildShape.skills')}</h2>
            <ul className="grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
              {shapedSkills(sheet, monster).map((skill) => (
                <li key={skill.skill} className="flex justify-between gap-2">
                  <span>{t(`skills.${skill.skill}`)}</span>
                  <span className={cn('tabular-nums', skill.proficient && 'font-semibold text-buff-foreground')}>
                    {skill.modifier}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">
              {[monster.senses, t('monsters.passivePerception', { value: sheet.skills.perception.passive })]
                .filter((part) => part !== null)
                .join(' · ')}
            </p>
          </section>
        )}
      </div>
      <div className="min-w-0 flex-[1_1_22rem] space-y-4">
        {monster !== null &&
          CREATURE_SECTIONS.map((section) => <MonsterTraitList key={section} section={section} monster={monster} />)}
        {others.length > 0 && (
          <section className="rounded-2xl border bg-card p-5">
            <h2 className="mb-3 font-display text-lg font-semibold text-primary">
              {t('characters.wildShape.otherForm')}
            </h2>
            <div className="flex flex-wrap gap-2">
              {others.map((form) => (
                <ChangeButton
                  key={form.id}
                  characterId={view.character.id}
                  request={{ kind: 'wildShape', change: { kind: 'transform', formId: form.id } }}
                  disabled={remaining < transformationCost(form.monster, wildShape)}
                  className="min-h-10 rounded-xl border px-3 text-sm hover:bg-secondary"
                >
                  {form.monster.name}
                </ChangeButton>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
