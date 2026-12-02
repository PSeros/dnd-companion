'use client';

import type {
  EncounterCompanionRow,
  EncounterCondition,
  EncounterFoeRow,
  EncounterHeroRow,
  EncounterLogEntry,
  EncounterRow,
} from '@dnd/application';
import { EXHAUSTION_DEATH_LEVEL } from '@dnd/domain';
import { BatteryLow, ChevronRight, Eye, EyeOff, Heart, Minus, Plus, Shield, Target, X, Zap } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { type ReactNode, useState } from 'react';
import { MonsterCard } from '../../compendium/components/MonsterCard';
import { MONSTER_SECTIONS, MonsterTraitList } from '../../compendium/components/MonsterTraitList';
import { characterLine } from '../../characters/characterLabels';
import { signed } from '../../characters/wizard/wizardLabels';
import { cn } from '@/lib/utils';
import type { EncounterCommands } from '../useEncounterChange';
import { EffectDetails } from './CombatantEffects';
import { ConditionMenu } from '../../shared/ConditionMenu';
import { FoeAdjustDialog } from './FoeAdjustDialog';
import { iconButton } from '../controlStyles';

type DetailTab = 'stats' | 'log';

/** Rechts neben der Tabelle: der Wertekasten wie bei der Tiergestalt, daneben der Verlauf nur für die Spielleitung */
export function DetailPanel(props: {
  readonly row: EncounterRow | EncounterCompanionRow | null;
  readonly conditions: readonly string[];
  readonly heroConditions: readonly string[];
  readonly log: readonly EncounterLogEntry[];
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat');
  const [tab, setTab] = useState<DetailTab>('stats');
  return (
    <section aria-label={t('details')} className="flex min-w-0 flex-col gap-3">
      <div role="tablist" className="inline-flex gap-0.5 self-end rounded-lg bg-muted p-0.5">
        {(['stats', 'log'] as const).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={cn(
              'h-9 rounded-md px-3 text-sm text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
              tab === key ? 'bg-secondary text-secondary-foreground' : 'hover:bg-accent hover:text-foreground',
            )}
          >
            {t(`tabs.${key}`)}
          </button>
        ))}
      </div>
      {tab === 'log' ? (
        <CombatLog log={props.log} />
      ) : (
        props.row !== null && (
          <RowDetails
            row={props.row}
            conditions={props.conditions}
            heroConditions={props.heroConditions}
            commands={props.commands}
          />
        )
      )}
    </section>
  );
}

function RowDetails(props: {
  readonly row: EncounterRow | EncounterCompanionRow;
  readonly conditions: readonly string[];
  readonly heroConditions: readonly string[];
  readonly commands: EncounterCommands;
}) {
  const { row } = props;
  switch (row.kind) {
    case 'foe':
      return <FoeDetails foe={row} conditions={props.conditions} commands={props.commands} />;
    case 'hero':
      return <HeroDetails hero={row} conditions={props.heroConditions} commands={props.commands} />;
    case 'companion':
      return <CompanionDetails companion={row} />;
  }
}

function CompanionDetails({ companion }: { readonly companion: EncounterCompanionRow }) {
  return (
    <>
      <MonsterCard
        monster={companion.monster}
        hideExperience
        heading={<h2 className="font-display text-2xl font-semibold text-heading">{companion.name}</h2>}
      >
        <EffectDetails effects={companion.effects} />
      </MonsterCard>
      {MONSTER_SECTIONS.map((section) => (
        <MonsterTraitList key={section} section={section} monster={companion.monster} />
      ))}
    </>
  );
}

function FoeDetails(props: {
  readonly foe: EncounterFoeRow;
  readonly conditions: readonly string[];
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat');
  const { foe, commands } = props;
  const ids = [foe.id];
  return (
    <>
      <MonsterCard
        monster={foe.monster}
        heading={
          <div className="flex items-start gap-2">
            <h2 className="min-w-0 flex-1 font-display text-2xl font-semibold text-heading">{foe.name}</h2>
            <button
              type="button"
              aria-label={t(foe.hidden ? 'reveal' : 'hide', { name: foe.name })}
              aria-pressed={foe.hidden}
              disabled={commands.pending}
              onClick={() => commands.run({ kind: 'hidden', ids, hidden: !foe.hidden })}
              className={iconButton(foe.hidden ? 'buff' : 'neutral')}
            >
              {foe.hidden ? <EyeOff aria-hidden className="size-4.5" /> : <Eye aria-hidden className="size-4.5" />}
            </button>
            <FoeAdjustDialog ids={ids} monster={foe.monster} name={foe.name} commands={commands} />
          </div>
        }
      >
        <ConditionControls id={foe.id} active={namesOf(foe)} options={props.conditions} commands={commands} />
      </MonsterCard>
      {MONSTER_SECTIONS.map((section) => (
        <MonsterTraitList key={section} section={section} monster={foe.monster} />
      ))}
    </>
  );
}

function namesOf(row: { readonly conditions: readonly EncounterCondition[] }): readonly string[] {
  return row.conditions.map(({ name }) => name);
}

function ConditionControls(props: {
  readonly id: string;
  readonly active: readonly string[];
  readonly options: readonly string[];
  readonly commands: EncounterCommands;
  /** Nur bei Helden: Erschöpfung ist eine Stufe auf ihrem Bogen, kein Zustand beim Namen. */
  readonly exhaustion?: number;
}) {
  const t = useTranslations();
  const { commands, exhaustion } = props;
  const ids = [props.id];
  const exhaustionName = t('combat.exhaustion');
  const options = props.options.filter((condition) => !props.active.includes(condition));
  const pick = (condition: string) =>
    exhaustion !== undefined && condition === exhaustionName
      ? commands.run({ kind: 'exhaustion', ids, delta: 1 })
      : commands.run({ kind: 'addCondition', ids, condition });
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {props.active.map((condition) => (
        <button
          key={condition}
          type="button"
          aria-label={t('combat.removeCondition', { condition })}
          disabled={commands.pending}
          onClick={() => commands.run({ kind: 'removeCondition', ids, condition })}
          className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-condition-border bg-condition px-2.5 text-sm text-condition-foreground transition-colors hover:border-condition-foreground/60 hover:bg-condition/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {condition}
          <X aria-hidden className="size-3.5" />
        </button>
      ))}
      {exhaustion !== undefined && exhaustion > 0 && (
        <ExhaustionChip id={props.id} level={exhaustion} commands={commands} />
      )}
      <ConditionMenu
        conditions={exhaustion === 0 ? [...options, exhaustionName].sort((a, b) => a.localeCompare(b, 'de')) : options}
        disabled={commands.pending}
        onPick={pick}
      />
    </div>
  );
}

function ExhaustionChip(props: { readonly id: string; readonly level: number; readonly commands: EncounterCommands }) {
  const t = useTranslations('combat');
  const { commands, level } = props;
  const change = (delta: 1 | -1) => commands.run({ kind: 'exhaustion', ids: [props.id], delta });
  const stepButton =
    'inline-flex size-7 items-center justify-center rounded-full transition-colors hover:bg-condition-border focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40';
  return (
    <span className="inline-flex min-h-8 items-center gap-1 rounded-full border border-condition-border bg-condition pr-0.5 pl-2.5 text-sm text-condition-foreground">
      <BatteryLow aria-hidden className="size-3.5" />
      {t('exhaustionLevel', { level })}
      <button
        type="button"
        aria-label={t('exhaustionDown')}
        disabled={commands.pending}
        onClick={() => change(-1)}
        className={stepButton}
      >
        <Minus aria-hidden className="size-3.5" />
      </button>
      <button
        type="button"
        aria-label={t('exhaustionUp')}
        disabled={commands.pending || level === EXHAUSTION_DEATH_LEVEL}
        onClick={() => change(1)}
        className={stepButton}
      >
        <Plus aria-hidden className="size-3.5" />
      </button>
    </span>
  );
}

function HeroDetails(props: {
  readonly hero: EncounterHeroRow;
  readonly conditions: readonly string[];
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat');
  const { hero } = props;
  const { stats } = hero;
  return (
    <aside className="space-y-4 rounded-2xl border border-buff-border bg-card p-5">
      <header className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-2xl font-semibold text-heading">{hero.name}</h2>
          <p className="text-sm text-muted-foreground">{characterLine(hero.summary)}</p>
        </div>
        <Link
          href={`/characters/${hero.summary.id}` as Route}
          aria-label={t('openSheet', { name: hero.name })}
          className={iconButton('neutral')}
        >
          <ChevronRight aria-hidden className="size-4.5" />
        </Link>
      </header>
      <dl className="grid grid-cols-3 gap-2 text-center">
        <Tile icon={<Shield aria-hidden className="mx-auto size-4.5 text-buff-foreground" />} label={t('armorClass')}>
          {stats.armorClass}
        </Tile>
        <Tile icon={<Heart aria-hidden className="mx-auto size-4.5 text-destructive" />} label={t('hitPoints')}>
          {stats.hitPoints}/{stats.hitPointMaximum}
        </Tile>
        <Tile
          icon={<Zap aria-hidden className="mx-auto size-4.5 text-buff-foreground" />}
          label={t('initiativeModifier')}
        >
          {signed(stats.initiative)}
        </Tile>
      </dl>
      <p className="text-sm text-muted-foreground">
        {t('passivePerception')} <strong className="font-semibold text-foreground">{stats.passivePerception}</strong>
      </p>
      {hero.concentratingOn !== null && (
        <p className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-buff-border bg-buff px-2.5 text-sm text-buff-foreground">
          <Target aria-hidden className="size-3.5" />
          {hero.concentratingOn}
        </p>
      )}
      <ConditionControls
        id={hero.id}
        active={namesOf(hero)}
        options={props.conditions}
        commands={props.commands}
        exhaustion={hero.exhaustion}
      />
      <EffectDetails effects={hero.effects} />
    </aside>
  );
}

function Tile(props: { readonly icon: ReactNode; readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="rounded-xl bg-muted px-1 py-2.5">
      {props.icon}
      <dt className="sr-only">{props.label}</dt>
      <dd className="mt-0.5 text-lg font-bold text-heading tabular-nums">{props.children}</dd>
    </div>
  );
}

function CombatLog({ log }: { readonly log: readonly EncounterLogEntry[] }) {
  const t = useTranslations('combat.log');
  return (
    <ol aria-label={t('label')} className="rounded-2xl border bg-card px-4 py-1.5">
      {log.map((entry, index) => (
        <li key={index} className="flex gap-2.5 border-b py-2.5 last:border-b-0">
          <span className="w-9 shrink-0 text-xs text-muted-foreground">{t('round', { round: entry.round })}</span>
          <span>{t(entry.kind === 'round' ? 'round_start' : entry.kind, { ...entry })}</span>
        </li>
      ))}
    </ol>
  );
}
