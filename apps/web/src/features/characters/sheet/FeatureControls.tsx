import { Check } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { CastDialog } from '../spells/CastDialog';
import { ChangeButton } from '../spells/ChangeButton';
import type { CastTarget, PoolModel } from '../spells/spellsPresenter';
import type { FeatureControlsModel, FeatureToggleModel, GrantedSpellModel } from './featureControlsPresenter';
import { EditableOnly } from './SheetAccess';
import { UsePips } from './UsePips';

interface FeatureControlsProps {
  readonly characterId: string;
  readonly featureId: string;
  readonly featureName: string;
  readonly controls: FeatureControlsModel;
  readonly targets: readonly CastTarget[];
  readonly concentratingOn: string | null;
  /** In Tiergestalt wird nicht gezaubert. */
  readonly castingBlocked: boolean;
}

/** Was sich an einem Merkmal bedienen lässt: Schalter, Auslösen, gewährte Zauber und Übungen */
export function FeatureControls(props: FeatureControlsProps) {
  const t = useTranslations('characters.features');
  const { controls, characterId } = props;
  const { action } = controls;
  return (
    <div className="space-y-2.5 border-t px-4 py-3 text-sm">
      {controls.toggles.map((toggle) => (
        <ToggleRow key={toggle.index} {...props} toggle={toggle} />
      ))}
      {action !== null && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-muted-foreground">{action.dialog.summary}</span>
          <span className="flex items-center gap-3">
            {action.uses !== null && <Uses characterId={characterId} name={props.featureName} pool={action.uses} />}
            <EditableOnly>
              <CastDialog
                characterId={characterId}
                entry={action.entry}
                dialog={action.dialog}
                targets={props.targets}
                concentratingOn={props.concentratingOn}
                triggerLabel={t('trigger')}
                disabled={action.uses?.remaining === 0}
              />
            </EditableOnly>
          </span>
        </div>
      )}
      {controls.grantedSpells.map((granted) => (
        <GrantedSpellRow key={granted.name} {...props} granted={granted} />
      ))}
      {controls.savingThrows.map((ability) => (
        <p key={ability} className="text-muted-foreground">
          {t('grantsSave', { ability })}
        </p>
      ))}
    </div>
  );
}

function ToggleRow(props: FeatureControlsProps & { readonly toggle: FeatureToggleModel }) {
  const t = useTranslations('characters.features');
  const { toggle } = props;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-muted-foreground">{toggle.text}</span>
      <ChangeButton
        characterId={props.characterId}
        request={{
          kind: 'state',
          change: { kind: 'toggleFeature', featureId: props.featureId, toggleIndex: toggle.index },
        }}
        pressed={toggle.on}
        label={t('toggle', { name: props.featureName })}
        className={cn(
          'inline-flex min-h-11 items-center gap-2.5 rounded-xl px-2 hover:bg-secondary',
          toggle.on ? 'font-semibold text-buff-foreground' : 'text-muted-foreground',
        )}
      >
        {t(toggle.on ? 'on' : 'off')}
        <span
          aria-hidden
          className={cn(
            'flex size-5.5 items-center justify-center rounded border',
            toggle.on && 'border-primary bg-primary text-primary-foreground',
          )}
        >
          {toggle.on && <Check className="size-4" />}
        </span>
      </ChangeButton>
    </div>
  );
}

function GrantedSpellRow(props: FeatureControlsProps & { readonly granted: GrantedSpellModel }) {
  const t = useTranslations('characters.features');
  const { granted, characterId } = props;
  const { pool, slug } = granted;
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-muted-foreground">
        {t('grants')}{' '}
        {slug === null ? (
          granted.name
        ) : (
          <Link
            href={compendiumHref({ kind: 'spell', slug, edition: granted.edition }) as Route}
            className="text-buff-foreground hover:underline"
          >
            {granted.name}
          </Link>
        )}
      </span>
      <span className="flex items-center gap-3">
        {pool === null ? (
          <span className="text-xs text-muted-foreground">{t('atWill')}</span>
        ) : (
          <Uses characterId={characterId} name={granted.name} pool={pool} />
        )}
        {!props.castingBlocked && <GrantedCast {...props} />}
      </span>
    </div>
  );
}

function GrantedCast(props: FeatureControlsProps & { readonly granted: GrantedSpellModel }) {
  const t = useTranslations('characters.spells');
  const { granted, characterId } = props;
  if (granted.dialog !== null) {
    return (
      <EditableOnly>
        <CastDialog
          characterId={characterId}
          entry={granted.entry}
          dialog={granted.dialog}
          targets={props.targets}
          concentratingOn={props.concentratingOn}
          disabled={granted.pool?.remaining === 0}
        />
      </EditableOnly>
    );
  }
  return granted.entry.target.kind === 'spell' ? (
    <ChangeButton
      characterId={characterId}
      request={{
        kind: 'state',
        change: { kind: 'castSpell', spellId: granted.entry.target.spellId, poolId: granted.pool?.poolId ?? null },
      }}
      disabled={granted.pool?.remaining === 0}
      className="min-h-9 rounded-lg border border-primary px-3 text-sm font-medium text-buff-foreground hover:bg-secondary"
    >
      {t('cast')}
    </ChangeButton>
  ) : null;
}

function Uses(props: { readonly characterId: string; readonly name: string; readonly pool: PoolModel }) {
  const { pool } = props;
  return (
    <UsePips
      characterId={props.characterId}
      target={{ kind: 'pool', poolId: pool.poolId }}
      label={props.name}
      remaining={pool.remaining}
      maximum={pool.maximum}
    />
  );
}
