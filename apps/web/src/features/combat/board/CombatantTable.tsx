'use client';

import type { EncounterCompanionRow, EncounterHeroRow, EncounterRow } from '@dnd/application';
import { CornerDownRight, EyeOff, Shield, Skull, Target } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';
import { CompanionIconView } from '../../characters/companions/CompanionIconView';
import { companionIconOf } from '../../characters/companions/companionPresenter';
import { PortraitImage } from '../../characters/components/PortraitImage';
import { cn } from '@/lib/utils';
import { FoeIcon } from '../FoeIcon';
import { hitPointBar } from '../encounterPresenter';
import type { EncounterCommands } from '../useEncounterChange';
import { AmountField } from './AmountField';
import { RowConditions, RowEffects } from './CombatantEffects';
import { InitiativeField } from './InitiativeField';

const FOE_AMOUNTS = ['damage', 'heal', 'temporaryHitPoints'] as const;

const ROW_COLUMNS = 'grid grid-cols-[1.75rem_3rem_minmax(0,1fr)_2.5rem_5.25rem_13rem] items-center gap-x-2';

type TableRow = EncounterRow | EncounterCompanionRow;

/** Schmal genug für den Wertekasten daneben; auf dem Handy scrollt sie seitlich. */
export function CombatantTable(props: {
  readonly rows: readonly EncounterRow[];
  readonly turnId: string | null;
  readonly selectedId: string | null;
  readonly picks: readonly string[];
  readonly commands: EncounterCommands;
  readonly onSelect: (id: string) => void;
  readonly onTogglePick: (id: string) => void;
}) {
  const t = useTranslations('combat');
  return (
    <div className="overflow-x-auto rounded-2xl border bg-card">
      <ul aria-label={t('order')} className="min-w-[35.5rem]">
        {props.rows.map((row) => (
          <Fragment key={row.id}>
            <Row
              row={row}
              active={row.id === props.turnId}
              selected={row.id === props.selectedId}
              picked={props.picks.includes(row.id)}
              commands={props.commands}
              onSelect={() => props.onSelect(row.id)}
              onTogglePick={() => props.onTogglePick(row.id)}
            />
            {row.kind === 'hero' &&
              row.companions.map((companion) => (
                <CompanionRow
                  key={companion.id}
                  companion={companion}
                  active={row.id === props.turnId}
                  selected={companion.id === props.selectedId}
                  onSelect={() => props.onSelect(companion.id)}
                />
              ))}
          </Fragment>
        ))}
      </ul>
    </div>
  );
}

function Row(props: {
  readonly row: EncounterRow;
  readonly active: boolean;
  readonly selected: boolean;
  readonly picked: boolean;
  readonly commands: EncounterCommands;
  readonly onSelect: () => void;
  readonly onTogglePick: () => void;
}) {
  const t = useTranslations('combat');
  const { row, active, commands } = props;
  return (
    <li
      aria-current={active ? 'true' : undefined}
      className={cn(
        ROW_COLUMNS,
        'min-h-16 border-b px-2.5 py-1.5 first:rounded-t-[15px] last:rounded-b-[15px] last:border-b-0',
        active && 'bg-secondary shadow-[inset_0_0_0_1px_var(--primary),0_0_18px_rgba(214,168,79,0.14)]',
      )}
    >
      <span className="flex justify-center">
        {row.kind === 'foe' && (
          <input
            type="checkbox"
            checked={props.picked}
            onChange={props.onTogglePick}
            aria-label={t('pick', { name: row.name })}
            className="size-5 cursor-pointer accent-primary"
          />
        )}
      </span>
      <InitiativeField
        value={row.initiative}
        label={t('initiativeOf', { name: row.name })}
        highlight={active}
        onCommit={(value) => commands.run({ kind: 'initiative', ids: [row.id], value })}
      />
      <RowName row={row} selected={props.selected} onSelect={props.onSelect} />
      <ArmorClass row={row} />
      <HitPointCell row={row} />
      <span className="flex justify-end">
        {row.kind === 'foe' && (
          <AmountField
            kinds={FOE_AMOUNTS}
            target={row.name}
            disabled={commands.pending}
            onApply={(kind, amount, done) => commands.run({ kind, ids: [row.id], amount }, done)}
          />
        )}
      </span>
      <RowStatus row={row} />
    </li>
  );
}

/** Handelt mit dem Helden: ohne eigene Initiative, seine TP pflegt der Spieler auf dem Bogen. */
function CompanionRow(props: {
  readonly companion: EncounterCompanionRow;
  readonly active: boolean;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  const { companion } = props;
  return (
    <li
      className={cn(
        ROW_COLUMNS,
        'min-h-12 border-b px-2.5 py-1 last:rounded-b-[15px] last:border-b-0',
        props.active && 'bg-secondary',
      )}
    >
      <span />
      <span className="flex justify-end text-muted-foreground">
        <CornerDownRight aria-hidden className="size-4" />
      </span>
      <RowName row={companion} selected={props.selected} onSelect={props.onSelect} />
      <ArmorClass row={companion} />
      <HitPointCell row={companion} />
      <span />
      <RowStatus row={companion} />
    </li>
  );
}

function RowStatus({ row }: { readonly row: TableRow }) {
  return (
    <>
      {row.kind !== 'foe' && <RowEffects effects={row.effects} />}
      <RowConditions conditions={row.conditions} exhaustion={row.kind === 'hero' ? row.exhaustion : 0} />
    </>
  );
}

function RowName(props: { readonly row: TableRow; readonly selected: boolean; readonly onSelect: () => void }) {
  const t = useTranslations('combat');
  const { row } = props;
  const foe = row.kind === 'foe' ? row : null;
  const defeated = foe?.defeated === true || (row.kind === 'companion' && row.hitPoints.current === 0);
  return (
    <button
      type="button"
      onClick={props.onSelect}
      aria-pressed={props.selected}
      className={cn(
        'flex min-h-11 min-w-0 items-center gap-2 rounded-lg border border-transparent p-0.5 text-left transition-colors hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
        props.selected && 'border-buff-border',
        defeated && 'opacity-50',
      )}
    >
      <Avatar row={row} />
      <span className="min-w-0">
        <span className="flex items-center gap-1 font-semibold text-heading">
          <span className="truncate">{row.name}</span>
          {foe?.hidden === true && (
            <EyeOff aria-label={t('hidden')} className="size-3.5 shrink-0 text-buff-foreground" />
          )}
          {defeated && <Skull aria-label={t('defeated')} className="size-3.5 shrink-0 text-muted-foreground" />}
        </span>
        <RowLine row={row} />
      </span>
    </button>
  );
}

function Avatar({ row }: { readonly row: TableRow }) {
  if (row.kind === 'companion') {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary">
        <CompanionIconView icon={companionIconOf(row.monster)} className="size-4.5 text-buff-foreground" />
      </span>
    );
  }
  if (row.kind === 'foe') {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-condition text-condition-foreground">
        <FoeIcon />
      </span>
    );
  }
  return (
    <span className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary">
      <PortraitImage character={row.summary} alt="" iconClassName="size-5" />
    </span>
  );
}

function RowLine({ row }: { readonly row: TableRow }) {
  const t = useTranslations('combat');
  return row.kind === 'hero' ? <HeroLine hero={row} unconscious={t('unconscious')} /> : null;
}

function HeroLine({ hero, unconscious }: { readonly hero: EncounterHeroRow; readonly unconscious: string }) {
  if (hero.dying !== null) {
    return <span className="block truncate text-xs text-condition-foreground">{unconscious}</span>;
  }
  return hero.concentratingOn === null ? null : (
    <span className="flex items-center gap-1 truncate text-xs text-buff-foreground">
      <Target aria-hidden className="size-3 shrink-0" />
      {hero.concentratingOn}
    </span>
  );
}

function ArmorClass({ row }: { readonly row: TableRow }) {
  const t = useTranslations('combat');
  const armorClass = row.kind === 'hero' ? row.stats.armorClass : row.monster.armorClass;
  return (
    <span className="inline-flex items-center gap-0.5 font-semibold text-muted-foreground" title={t('armorClass')}>
      <Shield aria-hidden className="size-3.5" />
      {armorClass}
    </span>
  );
}

function HitPointCell({ row }: { readonly row: TableRow }) {
  const t = useTranslations('combat');
  const { current, maximum, temporary } = hitPointsOf(row);
  const bar = hitPointBar(current, maximum);
  return (
    <span
      role="progressbar"
      aria-label={t('hitPointsOf', { name: row.name })}
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={maximum}
    >
      <span className="block font-semibold whitespace-nowrap tabular-nums">
        {current}/{maximum}
        {temporary > 0 && <span className="text-buff-foreground"> +{temporary}</span>}
      </span>
      <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-border">
        <span className={cn('block h-1.5', bar.color)} style={{ width: `${bar.percent}%` }} />
      </span>
    </span>
  );
}

function hitPointsOf(row: TableRow): { current: number; maximum: number; temporary: number } {
  return row.kind === 'hero'
    ? { current: row.stats.hitPoints, maximum: row.stats.hitPointMaximum, temporary: row.temporaryHitPoints }
    : row.hitPoints;
}
