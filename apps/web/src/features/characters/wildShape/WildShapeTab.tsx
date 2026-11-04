import type { CharacterView, WildShapeView } from '@dnd/application';
import { type DerivedSheet, type Monster, transformationCost, WILD_SHAPE_POOL_ID } from '@dnd/domain';
import { Ban, Clock, Heart, PawPrint, Shield } from 'lucide-react';
import type { Route } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { MonsterCard } from '../../compendium/components/MonsterCard';
import { MonsterTraitList, MonsterTraitNames, type TraitSection } from '../../compendium/components/MonsterTraitList';
import { SHEET_PARAM, SHEET_TABS } from '../sheet/sheetPresenter';
import { UsePips } from '../sheet/UsePips';
import { ChangeButton } from '../spells/ChangeButton';
import { AddFormDialog } from './AddFormDialog';
import {
  type FormTileModel,
  formTile,
  limitsModel,
  missingFormName,
  shapedAbilities,
  shapedSkills,
} from './wildShapePresenter';

/** Was im Reiter in Tiergestalt steht; Merkmale zuerst wie im Wertekasten, legendäre Aktionen gibt es nicht. */
const SHAPED_SECTIONS: readonly TraitSection[] = ['actions', 'bonusActions', 'reactions', 'traits'];

/** Entwurf A in eigener Gestalt (Gestalten als Kacheln, rechts die Karte), Entwurf B verwandelt */
export function WildShapeTab(props: { readonly view: CharacterView; readonly selectedFormId: string | null }) {
  const { view } = props;
  const { wildShape, sheet } = view;
  if (wildShape === null || sheet === null) {
    return null;
  }
  return (
    <div className="space-y-4">
      <WildShapeStatus view={view} wildShape={wildShape} sheet={sheet} />
      {wildShape.active === null ? (
        <FormGallery view={view} wildShape={wildShape} selectedFormId={props.selectedFormId} />
      ) : (
        <ShapedView view={view} wildShape={wildShape} sheet={sheet} />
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
  const known = wildShape.limits.knownForms;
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
      <StatusBox label={t(known === null ? 'characters.wildShape.favorites' : 'characters.wildShape.known')}>
        <span className="font-semibold text-heading tabular-nums">
          {known === null
            ? wildShape.forms.length
            : t('characters.wildShape.count', { count: wildShape.forms.length, limit: known })}
        </span>
        <span className="ml-auto">
          <AddFormDialog
            characterId={view.character.id}
            options={wildShape.options.map((option) => formTile(option, { t, rules: wildShape }))}
            rememberedIds={wildShape.forms.map((form) => form.id)}
            limit={known}
          />
        </span>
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

function FormGallery(props: {
  readonly view: CharacterView;
  readonly wildShape: WildShapeView;
  readonly selectedFormId: string | null;
}) {
  const t = useTranslations();
  const { view, wildShape } = props;
  const selected = wildShape.forms.find((form) => form.id === props.selectedFormId) ?? wildShape.forms[0] ?? null;
  if (selected === null) {
    return (
      <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
        {t('characters.wildShape.noForms')}
      </p>
    );
  }
  return (
    <div className="flex flex-wrap items-start gap-4">
      <ul aria-label={t('characters.wildShape.forms')} className="grid min-w-0 flex-[1_1_24rem] gap-2.5 sm:grid-cols-2">
        {wildShape.forms.map((form) => (
          <li key={form.id}>
            <FormTileLink
              href={formHref(view.character.id, form.id)}
              selected={form.id === selected.id}
              tile={form.monster === null ? null : formTile(form.monster, { t, rules: wildShape })}
              fallbackName={missingFormName(form.id)}
            />
          </li>
        ))}
      </ul>
      <div className="min-w-0 flex-[1_1_20rem] space-y-3">
        {selected.monster !== null && (
          <MonsterCard
            monster={selected.monster}
            heading={<h2 className="font-display text-2xl font-semibold text-heading">{selected.monster.name}</h2>}
          >
            <MonsterTraitNames monster={selected.monster} />
          </MonsterCard>
        )}
        <FormActions
          view={view}
          formId={selected.id}
          monster={selected.monster}
          cost={selected.monster === null ? 1 : transformationCost(selected.monster, wildShape)}
        />
      </div>
    </div>
  );
}

function formHref(characterId: string, formId: string): Route {
  const query = new URLSearchParams({ [SHEET_PARAM.tab]: SHEET_TABS.wildShape, [SHEET_PARAM.form]: formId });
  return `/characters/${characterId}?${query.toString()}` as Route;
}

function FormTileLink(props: {
  readonly href: Route;
  readonly selected: boolean;
  readonly tile: FormTileModel | null;
  readonly fallbackName: string;
}) {
  const t = useTranslations('characters.wildShape');
  const { tile } = props;
  return (
    <Link
      href={props.href}
      scroll={false}
      aria-current={props.selected ? 'true' : undefined}
      className={cn(
        'block h-full rounded-2xl border bg-card p-3.5 transition-colors hover:border-buff-border',
        props.selected && 'border-primary ring-1 ring-primary',
      )}
    >
      <span className="flex items-baseline justify-between gap-2">
        <span className="min-w-0 font-display text-lg font-semibold break-words text-heading">
          {tile?.name ?? props.fallbackName}
        </span>
        {tile !== null && (
          <span className="shrink-0 rounded-full border border-buff-border bg-secondary px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-secondary-foreground">
            {tile.challenge}
          </span>
        )}
      </span>
      {tile === null ? (
        <span className="mt-1 block text-xs text-muted-foreground">{t('missing')}</span>
      ) : (
        <>
          <span className="block text-xs text-muted-foreground">{tile.typeText}</span>
          <span className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-sm">
            <span className="inline-flex items-center gap-1" title={t('armorClass')}>
              <Shield aria-hidden className="size-3.5 text-buff-foreground" />
              {tile.armorClass}
            </span>
            <span className="inline-flex items-center gap-1" title={t('hitPoints')}>
              <Heart aria-hidden className="size-3.5 text-destructive" />
              {tile.hitPoints}
            </span>
            <span className="text-muted-foreground">{tile.speed}</span>
          </span>
          {tile.cost > 1 && (
            <span className="mt-2 inline-block rounded-full border border-buff-border px-2 py-0.5 text-xs text-buff-foreground">
              {t('cost', { count: tile.cost })}
            </span>
          )}
          {tile.attack !== null && (
            <span className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-semibold text-heading">{tile.attack.name}</span>
              <span className="rounded-md border border-buff-border bg-secondary px-1.5 text-secondary-foreground">
                {tile.attack.bonus}
              </span>
              <span className="rounded-md border border-condition-border bg-condition px-1.5 text-condition-foreground">
                {tile.attack.damage}
              </span>
            </span>
          )}
        </>
      )}
    </Link>
  );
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
    <div className="flex flex-wrap items-center gap-2">
      {monster !== null && (
        <ChangeButton
          characterId={view.character.id}
          request={{ kind: 'wildShape', change: { kind: 'transform', formId: props.formId } }}
          disabled={uses !== null && uses.remaining < props.cost}
          className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-primary bg-primary px-4 font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <PawPrint aria-hidden className="size-4.5" />
          {t('transform')}
          {props.cost > 1 && <span className="text-xs font-normal">· {t('cost', { count: props.cost })}</span>}
        </ChangeButton>
      )}
      <ChangeButton
        characterId={view.character.id}
        request={{ kind: 'wildShape', change: { kind: 'removeForm', formId: props.formId } }}
        className="min-h-11 rounded-xl border px-4 text-sm text-muted-foreground hover:bg-secondary"
      >
        {t('remove')}
      </ChangeButton>
      {monster !== null && (
        <Link
          href={compendiumHref({ kind: 'monster', slug: monster.slug, edition: monster.edition }) as Route}
          className="basis-full text-center text-sm text-muted-foreground hover:text-foreground"
        >
          {t('bestiary')}
        </Link>
      )}
    </div>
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
          SHAPED_SECTIONS.map((section) => <MonsterTraitList key={section} section={section} monster={monster} />)}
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
