'use client';

import type { EncounterFoeRow, EncounterHeroRow, EncounterView } from '@dnd/application';
import { adjustmentOf } from '@dnd/domain';
import { ArrowLeft, Check, Dices, Eye, EyeOff, Link2, Link2Off, Minus, Plus, Send, Swords, X } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { PortraitImage } from '../../characters/components/PortraitImage';
import { signed } from '../../characters/wizard/wizardLabels';
import { cn } from '@/lib/utils';
import { EndEncounterButton } from '../board/EndEncounterButton';
import { FoeAdjustDialog } from '../board/FoeAdjustDialog';
import { FoeSearch } from '../board/FoeSearch';
import { InitiativeField } from '../board/InitiativeField';
import { RollFoeInitiativeButton } from '../board/RollFoeInitiativeButton';
import { allHaveInitiative, type FoeGroup, foeGroups, parseWholeNumber } from '../encounterPresenter';
import { type EncounterCommands, useEncounterChange } from '../useEncounterChange';
import { RecallButton } from './RecallButton';
import { iconButton, INPUT_FEEDBACK } from '../controlStyles';

const MAX_GROUP = 20;

/** Gespeichert: Name und Gegner. Abgerufen: dazu die Helden und ihre Initiative, selbst eingetragen oder abgefragt. */
export function EncounterSetup(props: { readonly campaignId: string; readonly view: EncounterView }) {
  const t = useTranslations('combat.setup');
  const { campaignId, view } = props;
  const commands = useEncounterChange({ campaignId, encounterId: view.id });
  const saved = view.status === 'preparing';
  return (
    <div className="flex flex-col gap-4">
      {saved ? (
        <SavedHeader campaignId={campaignId} view={view} commands={commands} />
      ) : (
        <header className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">{view.name}</h1>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <EndEncounterButton campaignId={campaignId} />
            {view.canRequestInitiative && (
              <Button
                variant="outline"
                className="h-11 border-buff-border text-buff-foreground"
                disabled={commands.pending}
                onClick={() => commands.run({ kind: 'requestInitiative' })}
              >
                <Send aria-hidden />
                {t('requestInitiative')}
              </Button>
            )}
            <Button
              className="h-11 font-bold"
              disabled={commands.pending || !allHaveInitiative(view.rows)}
              onClick={() => commands.run({ kind: 'start' })}
            >
              <Swords aria-hidden />
              {t('start')}
            </Button>
          </div>
        </header>
      )}
      {commands.error !== null && (
        <p role="alert" className="text-sm text-destructive">
          {commands.error}
        </p>
      )}
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
        <Panel title={t('bestiary')}>
          <div className="flex max-h-[32rem] min-h-0 flex-col">
            <FoeSearch
              campaignId={campaignId}
              disabled={commands.pending}
              onPick={(option) => commands.run({ kind: 'addFoes', monsterId: option.id, count: 1, initiative: null })}
            />
          </div>
        </Panel>
        <div className="flex min-w-0 flex-col gap-4">
          {!saved && <HeroPanel view={view} commands={commands} />}
          <Panel title={t('foes')} action={<RollFoeInitiativeButton rows={view.rows} commands={commands} />}>
            {foeGroups(view.rows).map((group) => (
              <FoeGroupRow key={group.groupId} group={group} commands={commands} />
            ))}
          </Panel>
        </div>
      </div>
    </div>
  );
}

function SavedHeader(props: {
  readonly campaignId: string;
  readonly view: EncounterView;
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat.setup');
  const { campaignId, view, commands } = props;
  const commitName = (name: string) => {
    if (name.trim() !== '' && name.trim() !== view.name) {
      commands.run({ kind: 'rename', name });
    }
  };
  return (
    <header className="flex flex-col gap-3">
      <Link
        href={`/campaigns/${campaignId}/combat/saved` as Route}
        className="inline-flex items-center gap-1.5 self-start text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('back')}
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        <input
          key={view.name}
          aria-label={t('name')}
          defaultValue={view.name}
          maxLength={80}
          onBlur={(event) => commitName(event.target.value)}
          className={cn(
            'h-11 min-w-0 flex-1 basis-60 rounded-lg border border-input bg-background px-3 font-display text-xl font-semibold text-heading',
            INPUT_FEEDBACK,
          )}
        />
        <RecallButton campaignId={campaignId} encounterId={view.id} name={view.name} disabled={false} />
      </div>
    </header>
  );
}

function HeroPanel({ view, commands }: { readonly view: EncounterView; readonly commands: EncounterCommands }) {
  const t = useTranslations('combat.setup');
  const heroes = view.rows.filter((row): row is EncounterHeroRow => row.kind === 'hero');
  return (
    <Panel title={t('heroes')}>
      {heroes.map((hero) => (
        <HeroRow key={hero.id} hero={hero} commands={commands} />
      ))}
      {view.absentHeroes.map((hero) => (
        <div key={hero.id} className="flex items-center gap-3 rounded-lg border border-dashed px-3 py-1.5">
          <span className="min-w-0 flex-1 truncate text-muted-foreground">{hero.name}</span>
          <button
            type="button"
            aria-label={t('addHero', { name: hero.name })}
            disabled={commands.pending}
            onClick={() => commands.run({ kind: 'addHero', characterId: hero.id, initiative: null })}
            className={iconButton('buff')}
          >
            <Plus aria-hidden className="size-4.5" />
          </button>
        </div>
      ))}
      {heroes.length === 0 && view.absentHeroes.length === 0 && (
        <p className="text-sm text-muted-foreground">{t('noHeroes')}</p>
      )}
    </Panel>
  );
}

function Panel(props: {
  readonly title: string;
  readonly action?: React.ReactNode;
  readonly children: React.ReactNode;
}) {
  return (
    <section className="flex min-w-0 flex-col gap-2 rounded-2xl border bg-card p-4">
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-semibold text-primary">{props.title}</h2>
        {props.action}
      </div>
      {props.children}
    </section>
  );
}

function HeroRow({ hero, commands }: { readonly hero: EncounterHeroRow; readonly commands: EncounterCommands }) {
  const t = useTranslations('combat.setup');
  const tCombat = useTranslations('combat');
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg bg-muted px-2.5 py-1.5">
      <InitiativeField
        value={hero.initiative}
        label={tCombat('initiativeOf', { name: hero.name })}
        onCommit={(value) => commands.run({ kind: 'initiative', ids: [hero.id], value })}
      />
      <span className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary">
        <PortraitImage character={hero.summary} alt="" iconClassName="size-5" />
      </span>
      <span className="min-w-28 flex-1">
        <span className="block truncate font-semibold text-heading">{hero.name}</span>
        <span className="block text-xs text-muted-foreground">
          {t('heroLine', { modifier: signed(hero.stats.initiative), armorClass: hero.stats.armorClass })}
        </span>
      </span>
      {hero.initiative !== null && <Check aria-label={t('entered')} className="size-4.5 text-hp-high" />}
      <RemoveButton ids={[hero.id]} name={hero.name} commands={commands} />
    </div>
  );
}

function FoeGroupRow({ group, commands }: { readonly group: FoeGroup; readonly commands: EncounterCommands }) {
  const t = useTranslations('combat.setup');
  const [first] = group.foes;
  if (first === undefined) {
    return null;
  }
  const { monster } = first;
  const ids = group.foes.map((foe) => foe.id);
  const name = monster.name;
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-lg bg-muted px-2.5 py-1.5">
      <GroupInitiative group={group} name={name} commands={commands} />
      <span className="min-w-28 flex-1">
        <span className="block truncate font-semibold text-heading">{name}</span>
        <span className="block text-xs text-muted-foreground">
          {t('foeLine', { modifier: signed(monster.initiative), armorClass: monster.armorClass })}
        </span>
      </span>
      <HitPointField foe={first} ids={ids} commands={commands} />
      <CountStepper group={group} name={name} commands={commands} />
      <FoeAdjustDialog ids={ids} monster={monster} name={name} commands={commands} />
      <HideToggle foe={first} ids={ids} name={name} commands={commands} />
      <RemoveButton ids={ids} name={name} commands={commands} />
      {first.individualInitiative && <IndividualInitiatives group={group} name={name} commands={commands} />}
    </div>
  );
}

/** Gemeinsam: ein Feld für alle. Einzeln: Der Würfel würfelt für jeden, die Felder stehen darunter. */
function GroupInitiative(props: {
  readonly group: FoeGroup;
  readonly name: string;
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat.setup');
  const tCombat = useTranslations('combat');
  const { group, name, commands } = props;
  const [first] = group.foes;
  const ids = group.foes.map((foe) => foe.id);
  const individual = first?.individualInitiative === true;
  return (
    <span className="flex gap-1">
      {individual ? (
        <span className="inline-flex h-10 w-12 items-center justify-center text-center text-xs leading-tight text-muted-foreground">
          {t('eachFoe', { name })}
        </span>
      ) : (
        <InitiativeField
          value={first?.initiative ?? null}
          label={tCombat('initiativeOf', { name })}
          onCommit={(value) => commands.run({ kind: 'initiative', ids, value })}
        />
      )}
      <RollInitiativeButton
        label={individual ? t('rollEach', { name }) : t('rollInitiative', { name })}
        ids={ids}
        commands={commands}
      />
      {group.foes.length > 1 || individual ? (
        <InitiativeModeToggle group={group} name={name} commands={commands} />
      ) : (
        <span aria-hidden className="size-10" />
      )}
    </span>
  );
}

function RollInitiativeButton(props: {
  readonly label: string;
  readonly ids: readonly string[];
  readonly commands: EncounterCommands;
}) {
  const { label, ids, commands } = props;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={commands.pending}
      onClick={() => commands.run({ kind: 'rollInitiative', ids })}
      className={cn(iconButton('buff'), 'size-10')}
    >
      <Dices aria-hidden className="size-4.5" />
    </button>
  );
}

/** Die Spielleitung entscheidet je Gruppe, ob gleiche Gegner gemeinsam oder jeder für sich würfeln. */
function InitiativeModeToggle(props: {
  readonly group: FoeGroup;
  readonly name: string;
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat.setup');
  const { group, name, commands } = props;
  const individual = group.foes[0]?.individualInitiative === true;
  return (
    <button
      type="button"
      aria-pressed={individual}
      aria-label={t('individualOf', { name })}
      title={individual ? t('individualInitiative') : t('sharedInitiative')}
      disabled={commands.pending}
      onClick={() => commands.run({ kind: individual ? 'joinInitiative' : 'splitInitiative', groupId: group.groupId })}
      className={cn(iconButton(individual ? 'buff' : 'neutral'), 'size-10', individual && 'border-primary')}
    >
      {individual ? <Link2Off aria-hidden className="size-4.5" /> : <Link2 aria-hidden className="size-4.5" />}
    </button>
  );
}

function IndividualInitiatives(props: {
  readonly group: FoeGroup;
  readonly name: string;
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat.setup');
  const tCombat = useTranslations('combat');
  const { group, name, commands } = props;
  const foes = group.foes.toSorted((a, b) => a.number - b.number);
  return (
    <ul
      aria-label={t('eachInitiative', { name })}
      className="flex basis-full flex-wrap gap-2 border-t border-dashed border-input pt-2 pb-1"
    >
      {foes.map((foe) => (
        <li key={foe.id} className="inline-flex items-center gap-1.5 rounded-lg border bg-card py-1 pr-1 pl-2.5">
          <span className="text-sm font-semibold text-heading">{foe.name}</span>
          <InitiativeField
            value={foe.initiative}
            label={tCombat('initiativeOf', { name: foe.name })}
            onCommit={(value) => commands.run({ kind: 'initiative', ids: [foe.id], value })}
          />
          <RollInitiativeButton label={t('rollInitiative', { name: foe.name })} ids={[foe.id]} commands={commands} />
        </li>
      ))}
    </ul>
  );
}

function HitPointField(props: {
  readonly foe: EncounterFoeRow;
  readonly ids: readonly string[];
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat.setup');
  const { foe, ids, commands } = props;
  const commit = (text: string) => {
    const hitPoints = parseWholeNumber(text, foe.monster.hitPoints);
    if (hitPoints !== foe.monster.hitPoints && hitPoints >= 1) {
      commands.run({ kind: 'adjust', ids, adjustment: { ...adjustmentOf(foe.monster), hitPoints } });
    }
  };
  return (
    <label className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
      {t('hitPoints')}
      <input
        key={foe.monster.hitPoints}
        inputMode="numeric"
        aria-label={t('hitPointsOf', { name: foe.monster.name })}
        defaultValue={foe.monster.hitPoints}
        onBlur={(event) => commit(event.target.value)}
        className={cn(
          'h-11 w-16 rounded-lg border border-input bg-background text-center text-sm text-foreground',
          INPUT_FEEDBACK,
        )}
      />
    </label>
  );
}

function CountStepper(props: {
  readonly group: FoeGroup;
  readonly name: string;
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat.setup');
  const { group, name, commands } = props;
  const last = group.foes.at(-1);
  const count = group.foes.length;
  return (
    <span className="inline-flex items-center overflow-hidden rounded-lg border border-input">
      <button
        type="button"
        aria-label={t('fewer', { name })}
        disabled={commands.pending || count <= 1 || last === undefined}
        onClick={() => last !== undefined && commands.run({ kind: 'remove', ids: [last.id] })}
        className="inline-flex h-11 w-10 items-center justify-center bg-muted transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-40"
      >
        <Minus aria-hidden className="size-4" />
      </button>
      <span aria-label={t('count', { name })} className="w-8 text-center font-bold tabular-nums">
        {count}
      </span>
      <button
        type="button"
        aria-label={t('more', { name })}
        disabled={commands.pending || count >= MAX_GROUP}
        onClick={() => commands.run({ kind: 'extendGroup', groupId: group.groupId })}
        className="inline-flex h-11 w-10 items-center justify-center bg-muted transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset disabled:pointer-events-none disabled:opacity-40"
      >
        <Plus aria-hidden className="size-4" />
      </button>
    </span>
  );
}

function HideToggle(props: {
  readonly foe: EncounterFoeRow;
  readonly ids: readonly string[];
  readonly name: string;
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat');
  const { foe, ids, name, commands } = props;
  return (
    <button
      type="button"
      aria-label={t(foe.hidden ? 'reveal' : 'hide', { name })}
      aria-pressed={foe.hidden}
      disabled={commands.pending}
      onClick={() => commands.run({ kind: 'hidden', ids, hidden: !foe.hidden })}
      className={iconButton(foe.hidden ? 'buff' : 'neutral')}
    >
      {foe.hidden ? <EyeOff aria-hidden className="size-4.5" /> : <Eye aria-hidden className="size-4.5" />}
    </button>
  );
}

function RemoveButton(props: {
  readonly ids: readonly string[];
  readonly name: string;
  readonly commands: EncounterCommands;
}) {
  const t = useTranslations('combat.setup');
  return (
    <button
      type="button"
      aria-label={t('remove', { name: props.name })}
      disabled={props.commands.pending}
      onClick={() => props.commands.run({ kind: 'remove', ids: props.ids })}
      className={iconButton('ghost')}
    >
      <X aria-hidden className="size-4.5" />
    </button>
  );
}
