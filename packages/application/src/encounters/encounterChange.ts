import {
  addFoeCondition,
  addFoes,
  addHero,
  adjustFoes,
  advanceTurn,
  type Combatant,
  damageFoes,
  type Encounter,
  type FoeAdjustment,
  type FoeCombatant,
  foeName,
  grantFoesTemporaryHitPoints,
  healFoes,
  type HeroCombatant,
  type Monster,
  removeCombatants,
  removeFoeCondition,
  renameEncounter,
  requestInitiative,
  revertTurn,
  joinGroupInitiative,
  rerollInitiative,
  rollFoeInitiative,
  splitGroupInitiative,
  setHidden,
  setInitiative,
  startEncounter,
} from '@dnd/domain';
import type { IdGenerator } from '../ports/idGenerator';
import { addImportedFoes, type ImportedFoe, type ResolvedFoe } from './encounterImport';
import type { EncounterLogEntry } from './encounterLog';

interface AmountChange {
  readonly kind: 'damage' | 'heal' | 'temporaryHitPoints';
  readonly ids: readonly string[];
  readonly amount: number;
}

interface ConditionChange {
  readonly kind: 'addCondition' | 'removeCondition';
  readonly ids: readonly string[];
  readonly condition: string;
}

/** Was die Spielleitung am Kampf ändert – als Kommandos, die auf den aktuellen Stand angewendet werden */
export type EncounterChange =
  | { readonly kind: 'addFoes'; readonly monsterId: string; readonly count: number; readonly initiative: number | null }
  | { readonly kind: 'importFoes'; readonly foes: readonly ImportedFoe[] }
  | { readonly kind: 'extendGroup'; readonly groupId: string }
  | { readonly kind: 'addHero'; readonly characterId: string; readonly initiative: number | null }
  | { readonly kind: 'remove'; readonly ids: readonly string[] }
  | { readonly kind: 'initiative'; readonly ids: readonly string[]; readonly value: number }
  | { readonly kind: 'hidden'; readonly ids: readonly string[]; readonly hidden: boolean }
  | AmountChange
  | ConditionChange
  /** Nur bei Helden: Die Stufe liegt auf ihrem Bogen, Gegner tragen Erschöpfung als Zustand beim Namen. */
  | { readonly kind: 'exhaustion'; readonly ids: readonly string[]; readonly delta: 1 | -1 }
  | { readonly kind: 'adjust'; readonly ids: readonly string[]; readonly adjustment: FoeAdjustment }
  | { readonly kind: 'rename'; readonly name: string }
  | InitiativeChange
  | { readonly kind: 'requestInitiative' | 'start' | 'next' | 'previous' };

/** Würfeln und die Wahl, ob eine Gruppe gemeinsam oder jeder Gegner für sich würfelt */
type InitiativeChange =
  | { readonly kind: 'rollFoeInitiative' }
  | { readonly kind: 'rollInitiative'; readonly ids: readonly string[] }
  | { readonly kind: 'splitInitiative' | 'joinInitiative'; readonly groupId: string };

export interface EncounterChangeContext {
  readonly ids: IdGenerator;
  /** Nur bei `addFoes` vorhanden */
  readonly monster: Monster | null;
  /** Nur bei `importFoes` gefüllt */
  readonly imported: readonly ResolvedFoe[];
  /** Nur bei `addHero` vorhanden */
  readonly hero: HeroCombatant | null;
  /** Der Würfel fällt auf dem Server (Port `RandomSource`). */
  readonly rollD20: () => number;
}

export function applyEncounterChange(
  encounter: Encounter,
  change: EncounterChange,
  context: EncounterChangeContext,
): Encounter {
  if (isFlowChange(change)) {
    return applyFlowChange(encounter, change.kind);
  }
  if (isInitiativeChange(change)) {
    return applyInitiativeChange(encounter, change, context.rollD20);
  }
  switch (change.kind) {
    case 'addFoes':
      return addFoesOf(encounter, change, context);
    case 'importFoes':
      return addImportedFoes(encounter, context.imported, context.ids);
    case 'extendGroup':
      return extendGroup(encounter, change.groupId, context.ids);
    case 'addHero':
      return addHeroOf(encounter, context.hero);
    case 'remove':
      return removeCombatants(encounter, change.ids);
    case 'rename':
      return renameEncounter(encounter, change.name);
    case 'exhaustion':
      return encounter;
    default:
      return applyCombatantChange(encounter, change);
  }
}

const INITIATIVE_KINDS: readonly string[] = [
  'rollFoeInitiative',
  'rollInitiative',
  'splitInitiative',
  'joinInitiative',
];

function isInitiativeChange(change: EncounterChange): change is InitiativeChange {
  return INITIATIVE_KINDS.includes(change.kind);
}

function applyInitiativeChange(encounter: Encounter, change: InitiativeChange, rollD20: () => number): Encounter {
  switch (change.kind) {
    case 'rollFoeInitiative':
      return rollFoeInitiative(encounter, rollD20);
    case 'rollInitiative':
      return rerollInitiative(encounter, change.ids, rollD20);
    case 'splitInitiative':
      return splitGroupInitiative(encounter, change.groupId);
    case 'joinInitiative':
      return joinGroupInitiative(encounter, change.groupId);
  }
}

const FLOW_KINDS = ['requestInitiative', 'start', 'next', 'previous'] as const;
type FlowKind = (typeof FLOW_KINDS)[number];

function isFlowChange(change: EncounterChange): change is { readonly kind: FlowKind } {
  return (FLOW_KINDS as readonly string[]).includes(change.kind);
}

function applyFlowChange(encounter: Encounter, kind: FlowKind): Encounter {
  switch (kind) {
    case 'requestInitiative':
      return requestInitiative(encounter);
    case 'start':
      return startEncounter(encounter);
    case 'next':
      return advanceTurn(encounter);
    case 'previous':
      return revertTurn(encounter);
  }
}

type CombatantChange = Extract<
  EncounterChange,
  {
    readonly kind:
      | 'initiative'
      | 'hidden'
      | 'damage'
      | 'heal'
      | 'temporaryHitPoints'
      | 'addCondition'
      | 'removeCondition'
      | 'adjust';
  }
>;

function applyCombatantChange(encounter: Encounter, change: CombatantChange): Encounter {
  switch (change.kind) {
    case 'initiative':
      return setInitiative(encounter, change.ids, change.value);
    case 'hidden':
      return setHidden(encounter, change.ids, change.hidden);
    case 'adjust':
      return adjustFoes(encounter, change.ids, change.adjustment);
    case 'addCondition':
      return addFoeCondition(encounter, change.ids, change.condition);
    case 'removeCondition':
      return removeFoeCondition(encounter, change.ids, change.condition);
    default:
      return applyAmount(encounter, change);
  }
}

const AMOUNT_CHANGES = { damage: damageFoes, heal: healFoes, temporaryHitPoints: grantFoesTemporaryHitPoints };

function applyAmount(encounter: Encounter, change: AmountChange): Encounter {
  return AMOUNT_CHANGES[change.kind](encounter, change.ids, change.amount);
}

function addHeroOf(encounter: Encounter, hero: HeroCombatant | null): Encounter {
  return hero === null ? encounter : addHero(encounter, hero);
}

/** Wer denselben Gegner noch einmal wählt, vergrößert die Gruppe, statt eine zweite „Goblin 1“ anzulegen. */
function addFoesOf(
  encounter: Encounter,
  change: { readonly count: number; readonly initiative: number | null },
  context: EncounterChangeContext,
): Encounter {
  const { monster, ids } = context;
  if (monster === null) {
    return encounter;
  }
  const group = foesOf(encounter).find((foe) => foe.monster.id === monster.id);
  return addFoes(encounter, {
    ids: Array.from({ length: change.count }, () => ids.next()),
    groupId: group?.groupId ?? ids.next(),
    monster: group?.monster ?? monster,
    initiative: group?.initiative ?? change.initiative,
    hidden: group?.hidden ?? false,
  });
}

function extendGroup(encounter: Encounter, groupId: string, ids: IdGenerator): Encounter {
  const template = foesOf(encounter).find((foe) => foe.groupId === groupId);
  if (template === undefined) {
    return encounter;
  }
  return addFoes(encounter, {
    ids: [ids.next()],
    groupId,
    monster: template.monster,
    initiative: template.initiative,
    hidden: template.hidden,
  });
}

function foesOf(encounter: Encounter): readonly FoeCombatant[] {
  return encounter.combatants.filter((combatant): combatant is FoeCombatant => combatant.kind === 'foe');
}

interface LogContext {
  readonly before: Encounter;
  readonly after: Encounter;
  readonly round: number;
  readonly nameOf: (encounter: Encounter, combatant: Combatant) => string;
  readonly touched: (ids: readonly string[]) => readonly Combatant[];
}

/** Was in den Verlauf gehört; Vorbereitungen sehen die Mitspieler nicht, dort entsteht nichts. */
export function logEntriesFor(input: {
  readonly before: Encounter;
  readonly after: Encounter;
  readonly change: EncounterChange;
  readonly heroName: (combatant: Combatant) => string;
}): readonly EncounterLogEntry[] {
  const { before, after, change } = input;
  if (before.status !== 'running' && change.kind !== 'start') {
    return [];
  }
  const context: LogContext = {
    before,
    after,
    round: after.round,
    nameOf: (encounter, combatant) =>
      combatant.kind === 'foe' ? foeName(encounter, combatant) : input.heroName(combatant),
    touched: (ids) => before.combatants.filter((combatant) => ids.includes(combatant.id)),
  };
  return flowEntries(change, context) ?? combatantEntries(change, context);
}

function flowEntries(change: EncounterChange, context: LogContext): readonly EncounterLogEntry[] | null {
  const { before, after, round } = context;
  switch (change.kind) {
    case 'start':
      return [{ kind: 'started', round }];
    case 'next':
    case 'previous':
      return after.round > before.round ? [{ kind: 'round', round }] : [];
    case 'addFoes':
    case 'importFoes':
    case 'extendGroup':
    case 'addHero':
      return after.combatants
        .filter((combatant) => !before.combatants.some((other) => other.id === combatant.id))
        .map((combatant) => ({ kind: 'joined', round, name: context.nameOf(after, combatant) }));
    default:
      return null;
  }
}

function combatantEntries(change: EncounterChange, context: LogContext): readonly EncounterLogEntry[] {
  const { before, round, nameOf, touched } = context;
  switch (change.kind) {
    case 'damage':
    case 'heal':
    case 'temporaryHitPoints':
      return amountEntries(change, context);
    case 'addCondition':
    case 'removeCondition':
      return touched(change.ids).map((combatant) => ({
        kind: change.kind === 'addCondition' ? 'condition' : 'conditionEnded',
        round,
        name: nameOf(before, combatant),
        condition: change.condition,
      }));
    case 'hidden':
      return change.hidden
        ? []
        : touched(change.ids).map((combatant) => ({ kind: 'revealed', round, name: nameOf(before, combatant) }));
    case 'remove':
      return touched(change.ids).map((combatant) => ({ kind: 'left', round, name: nameOf(before, combatant) }));
    default:
      return [];
  }
}

function amountEntries(change: AmountChange, context: LogContext): readonly EncounterLogEntry[] {
  const { before, after, round, nameOf, touched } = context;
  return touched(change.ids)
    .filter((combatant) => combatant.kind === 'foe')
    .flatMap((combatant) => {
      const name = nameOf(before, combatant);
      const entry = { kind: change.kind, round, name, amount: change.amount };
      return justDefeated(combatant, after) ? [entry, { kind: 'defeated', round, name } as const] : [entry];
    });
}

function justDefeated(combatant: Combatant, after: Encounter): boolean {
  const now = after.combatants.find((other) => other.id === combatant.id);
  return (
    combatant.kind === 'foe' && combatant.hitPoints.current > 0 && now?.kind === 'foe' && now.hitPoints.current === 0
  );
}
