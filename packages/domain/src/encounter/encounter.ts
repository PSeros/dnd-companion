import type { CampaignId, CharacterId, EncounterId } from '../shared/ids';
import type { Monster } from '../compendium/monster';
import { grantTemporaryHitPoints, heal, type HitPoints, takeDamage } from '../combat/hitPoints';

/**
 * „preparing“: gespeichert. „ready“: als Kopie abgerufen, noch geheim – die Spielleitung kann die Initiative selbst
 * eintragen. „initiative“: Sie hat die Mitspieler gefragt. Ab da sehen diese den Kampf in ihrer Leiste.
 */
export const ENCOUNTER_STATUSES = ['preparing', 'ready', 'initiative', 'running'] as const;
export type EncounterStatus = (typeof ENCOUNTER_STATUSES)[number];

interface CombatantBase {
  readonly id: string;
  /** null, solange niemand gewürfelt hat */
  readonly initiative: number | null;
  /** Geschicklichkeitswert: entscheidet bei gleicher Initiative */
  readonly dexterity: number;
}

/** TP und Zustand eines Helden stehen auf seinem Bogen, der Kampf merkt sich nur seinen Platz in der Reihenfolge. */
export interface HeroCombatant extends CombatantBase {
  readonly kind: 'hero';
  readonly characterId: CharacterId;
  /** Die Spielleitung hat die Initiative angefragt; erst dann sieht der Spieler die Abfrage. */
  readonly initiativeRequested: boolean;
}

export interface FoeCombatant extends CombatantBase {
  readonly kind: 'foe';
  /** Gleiche Gegner, die zusammen dazukamen */
  readonly groupId: string;
  /** Laufende Nummer innerhalb der Gruppe */
  readonly number: number;
  /** Eigene Kopie des Wertekastens: Die Spielleitung darf sie für diesen Kampf ändern. */
  readonly monster: Monster;
  readonly hitPoints: HitPoints;
  readonly conditions: readonly string[];
  /** Für Mitspieler unsichtbar, bis die Spielleitung ihn aufdeckt */
  readonly hidden: boolean;
}

export type Combatant = HeroCombatant | FoeCombatant;

/** Ein gespeicherter Kampf oder – höchstens einer je Abenteuer – der abgerufene */
export interface Encounter {
  readonly id: EncounterId;
  readonly campaignId: CampaignId;
  readonly name: string;
  readonly status: EncounterStatus;
  readonly round: number;
  /** Wer gerade dran ist; null vor dem Start */
  readonly turnId: string | null;
  readonly combatants: readonly Combatant[];
  /** Optimistisches Locking */
  readonly version: number;
}

export const ENCOUNTER_ERRORS = [
  'missingInitiative',
  'notStarted',
  'noCombatants',
  'alreadyLive',
  'invalidName',
] as const;
export type EncounterErrorReason = (typeof ENCOUNTER_ERRORS)[number];

export class EncounterError extends Error {
  constructor(readonly reason: EncounterErrorReason) {
    super(`Kampf: ${reason}`);
    this.name = 'EncounterError';
  }
}

export class InvalidFoeChangeError extends Error {
  constructor(detail: string) {
    super(detail);
    this.name = 'InvalidFoeChangeError';
  }
}

const MAX_NAME_LENGTH = 80;

function validName(name: string): string {
  const trimmed = name.trim();
  if (trimmed === '' || trimmed.length > MAX_NAME_LENGTH) {
    throw new EncounterError('invalidName');
  }
  return trimmed;
}

/** Ein neuer gespeicherter Kampf: Helden kommen erst beim Abrufen dazu, dann weiß man, wer am Tisch sitzt. */
export function newEncounter(input: {
  readonly id: EncounterId;
  readonly campaignId: CampaignId;
  readonly name: string;
}): Encounter {
  return {
    ...input,
    name: validName(input.name),
    status: 'preparing',
    round: 1,
    turnId: null,
    combatants: [],
    version: 0,
  };
}

export function renameEncounter(encounter: Encounter, name: string): Encounter {
  return { ...encounter, name: validName(name) };
}

/**
 * Ruft einen gespeicherten Kampf ab: Der Kampf läuft auf einer Kopie, die gespeicherte Fassung bleibt für später, auch
 * wenn im Kampf Werte geändert werden.
 */
export function recallEncounter(
  saved: Encounter,
  input: { readonly id: EncounterId; readonly heroes: readonly HeroCombatant[]; readonly nextId: () => string },
): Encounter {
  if (saved.status !== 'preparing') {
    throw new EncounterError('notStarted');
  }
  const foes = saved.combatants.flatMap((combatant) =>
    combatant.kind === 'foe' ? [{ ...combatant, id: input.nextId() }] : [],
  );
  return {
    ...saved,
    id: input.id,
    status: 'ready',
    round: 1,
    turnId: null,
    combatants: [...input.heroes, ...foes],
    version: 0,
  };
}

export function heroCombatant(input: {
  readonly id: string;
  readonly characterId: CharacterId;
  readonly dexterity: number;
}): HeroCombatant {
  return { ...input, kind: 'hero', initiative: null, initiativeRequested: false };
}

export function isDefeated(combatant: Combatant): boolean {
  return combatant.kind === 'foe' && combatant.hitPoints.current === 0;
}

/** „Goblin 2“, solange es mehrere gibt; ein einzelner Gegner heißt einfach „Oger“ */
export function foeName(encounter: Encounter, foe: FoeCombatant): string {
  const size = encounter.combatants.filter((other) => other.kind === 'foe' && other.groupId === foe.groupId).length;
  return size > 1 ? `${foe.monster.name} ${foe.number}` : foe.monster.name;
}

/** Fügt weitere Gegner hinzu; ihre Nummern schließen an die der Gruppe an. */
export function addFoes(
  encounter: Encounter,
  input: {
    readonly ids: readonly string[];
    readonly groupId: string;
    readonly monster: Monster;
    readonly initiative: number | null;
    readonly hidden: boolean;
  },
): Encounter {
  const numbers = encounter.combatants.flatMap((other) =>
    other.kind === 'foe' && other.groupId === input.groupId ? [other.number] : [],
  );
  const first = Math.max(0, ...numbers) + 1;
  const foes = input.ids.map((id, index): FoeCombatant => ({
    id,
    kind: 'foe',
    groupId: input.groupId,
    number: first + index,
    monster: input.monster,
    hitPoints: { current: input.monster.hitPoints, maximum: input.monster.hitPoints, temporary: 0 },
    conditions: [],
    hidden: input.hidden,
    initiative: input.initiative,
    dexterity: input.monster.abilities.dexterity,
  }));
  return { ...encounter, combatants: [...encounter.combatants, ...foes] };
}

export function addHero(encounter: Encounter, hero: HeroCombatant): Encounter {
  return { ...encounter, combatants: [...encounter.combatants, hero] };
}

export function setInitiative(encounter: Encounter, ids: readonly string[], initiative: number): Encounter {
  return updateCombatants(encounter, ids, (combatant) => ({ ...combatant, initiative }));
}

/**
 * Gleiche Gegner handeln zusammen: Jede Gruppe würfelt einmal einen W20 und addiert ihren Initiativebonus. Wer schon
 * Initiative hat, behält sie, damit „Würfeln“ nichts überschreibt, was die Spielleitung eingetragen hat.
 */
export function rollFoeInitiative(encounter: Encounter, rollD20: () => number): Encounter {
  const waiting = encounter.combatants.filter(
    (combatant): combatant is FoeCombatant => combatant.kind === 'foe' && combatant.initiative === null,
  );
  const groups = new Map<string, readonly FoeCombatant[]>();
  for (const foe of waiting) {
    groups.set(foe.groupId, [...(groups.get(foe.groupId) ?? []), foe]);
  }
  return [...groups.values()].reduce((current, [first, ...others]) => {
    if (first === undefined) {
      return current;
    }
    const ids = [first, ...others].map((foe) => foe.id);
    return setInitiative(current, ids, rollD20() + first.monster.initiative);
  }, encounter);
}

export function setHidden(encounter: Encounter, ids: readonly string[], hidden: boolean): Encounter {
  return updateFoes(encounter, ids, (foe) => ({ ...foe, hidden }));
}

export function damageFoes(encounter: Encounter, ids: readonly string[], amount: number): Encounter {
  assertAmount(amount);
  return updateFoes(encounter, ids, (foe) => ({ ...foe, hitPoints: takeDamage(foe.hitPoints, amount).hitPoints }));
}

export function healFoes(encounter: Encounter, ids: readonly string[], amount: number): Encounter {
  assertAmount(amount);
  return updateFoes(encounter, ids, (foe) => ({ ...foe, hitPoints: heal(foe.hitPoints, amount) }));
}

export function grantFoesTemporaryHitPoints(encounter: Encounter, ids: readonly string[], amount: number): Encounter {
  assertAmount(amount);
  return updateFoes(encounter, ids, (foe) => ({ ...foe, hitPoints: grantTemporaryHitPoints(foe.hitPoints, amount) }));
}

export function addFoeCondition(encounter: Encounter, ids: readonly string[], condition: string): Encounter {
  return updateFoes(encounter, ids, (foe) =>
    foe.conditions.includes(condition) ? foe : { ...foe, conditions: [...foe.conditions, condition] },
  );
}

export function removeFoeCondition(encounter: Encounter, ids: readonly string[], condition: string): Encounter {
  return updateFoes(encounter, ids, (foe) => ({
    ...foe,
    conditions: foe.conditions.filter((other) => other !== condition),
  }));
}

export function updateFoes(
  encounter: Encounter,
  ids: readonly string[],
  change: (foe: FoeCombatant) => FoeCombatant,
): Encounter {
  return updateCombatants(encounter, ids, (combatant) => (combatant.kind === 'foe' ? change(combatant) : combatant));
}

function updateCombatants(
  encounter: Encounter,
  ids: readonly string[],
  change: (combatant: Combatant) => Combatant,
): Encounter {
  return {
    ...encounter,
    combatants: encounter.combatants.map((combatant) => (ids.includes(combatant.id) ? change(combatant) : combatant)),
  };
}

function assertAmount(amount: number): void {
  if (!Number.isInteger(amount) || amount < 1) {
    throw new InvalidFoeChangeError(`Kein gültiger Betrag: ${amount}`);
  }
}
