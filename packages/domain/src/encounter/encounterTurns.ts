import { initiativeOrder } from '../combat/initiative';
import type { TurnBoundary, TurnBoundaryEvent } from '../effects/effect';
import { type Combatant, type Encounter, EncounterError, isDefeated } from './encounter';

/** Die ganze Reihenfolge, auch besiegte Gegner */
export function encounterOrder(encounter: Encounter): readonly Combatant[] {
  return initiativeOrder(encounter.combatants);
}

/** Abgerufen immer; später nur, wenn ein Held ohne Initiative dazugekommen ist und noch niemand ihn gefragt hat */
export function canRequestInitiative(encounter: Encounter): boolean {
  return (
    encounter.status === 'ready' ||
    (encounter.status !== 'preparing' && encounter.combatants.some((combatant) => isUnasked(combatant)))
  );
}

function isUnasked(combatant: Combatant): boolean {
  return combatant.kind === 'hero' && combatant.initiative === null && combatant.initiativeRequested !== true;
}

/** Die Entscheidung der Spielleitung: Sie kann die Initiative auch selbst eintragen und gleich starten. */
export function requestInitiative(encounter: Encounter): Encounter {
  if (!canRequestInitiative(encounter)) {
    throw new EncounterError('notStarted');
  }
  const ready = encounter.status === 'ready';
  return {
    ...encounter,
    status: ready ? 'initiative' : encounter.status,
    combatants: encounter.combatants.map((combatant) =>
      combatant.kind === 'hero' && (ready || isUnasked(combatant))
        ? { ...combatant, initiativeRequested: true }
        : combatant,
    ),
  };
}

/** Erst wenn alle eine Initiative haben, kann der Kampf beginnen – gefragt oder selbst eingetragen. */
export function startEncounter(encounter: Encounter): Encounter {
  if (encounter.status !== 'ready' && encounter.status !== 'initiative') {
    throw new EncounterError('notStarted');
  }
  if (encounter.combatants.length === 0) {
    throw new EncounterError('noCombatants');
  }
  if (encounter.combatants.some((combatant) => combatant.initiative === null)) {
    throw new EncounterError('missingInitiative');
  }
  const order = encounterOrder(encounter).filter((combatant) => !isDefeated(combatant));
  return { ...encounter, status: 'running', round: 1, turnId: order[0]?.id ?? null };
}

export function advanceTurn(encounter: Encounter): Encounter {
  return moveTurn(encounter, 1);
}

/** Welche Zuggrenzen ein Zugwechsel überschreitet; ohne Wechsel keine */
export function turnBoundaries(before: Encounter, after: Encounter): readonly TurnBoundaryEvent[] {
  if (before.turnId === after.turnId && before.round === after.round) {
    return [];
  }
  return [...boundaryOf(before, 'endOfTurn'), ...boundaryOf(after, 'startOfTurn')];
}

function boundaryOf(encounter: Encounter, boundary: TurnBoundary): readonly TurnBoundaryEvent[] {
  const combatant = encounter.combatants.find(({ id }) => id === encounter.turnId);
  return combatant === undefined ? [] : [{ anchorId: anchorIdOf(combatant), boundary }];
}

function anchorIdOf(combatant: Combatant): string {
  return combatant.kind === 'hero' ? combatant.characterId : combatant.id;
}

/** Zurück, falls die Spielleitung sich verklickt hat */
export function revertTurn(encounter: Encounter): Encounter {
  return moveTurn(encounter, -1);
}

function moveTurn(encounter: Encounter, step: 1 | -1): Encounter {
  if (encounter.status !== 'running') {
    throw new EncounterError('notStarted');
  }
  const order = encounterOrder(encounter);
  const start = order.findIndex((combatant) => combatant.id === encounter.turnId);
  let round = encounter.round;
  let index = start;
  for (let walked = 0; walked < order.length; walked += 1) {
    index += step;
    if (index >= order.length) {
      index = 0;
      round += 1;
    } else if (index < 0) {
      index = order.length - 1;
      round = Math.max(1, round - 1);
    }
    const candidate = order[index];
    if (candidate !== undefined && !isDefeated(candidate)) {
      return { ...encounter, round, turnId: candidate.id };
    }
  }
  return encounter;
}

/** Nimmt Teilnehmer heraus; war einer von ihnen dran, ist der Nächste an der Reihe. */
export function removeCombatants(encounter: Encounter, ids: readonly string[]): Encounter {
  const active = encounter.turnId !== null && ids.includes(encounter.turnId);
  const moved = active && encounter.status === 'running' ? nextRemaining(encounter, ids) : encounter;
  return { ...moved, combatants: moved.combatants.filter((combatant) => !ids.includes(combatant.id)) };
}

function nextRemaining(encounter: Encounter, ids: readonly string[]): Encounter {
  const remaining = removeFrom(encounter, ids, encounter.turnId);
  const next = advanceTurn(remaining);
  return { ...encounter, round: next.round, turnId: next.turnId === encounter.turnId ? null : next.turnId };
}

/** Der Aktive bleibt als Ausgangspunkt erhalten, damit die Suche an seinem Platz weitergeht. */
function removeFrom(encounter: Encounter, ids: readonly string[], keep: string | null): Encounter {
  return {
    ...encounter,
    combatants: encounter.combatants.filter((combatant) => combatant.id === keep || !ids.includes(combatant.id)),
  };
}

/** Helden, deren Charakter das Abenteuer verlassen hat, fallen heraus. */
export function withoutMissingHeroes(encounter: Encounter, characterIds: readonly string[]): Encounter {
  const missing = encounter.combatants.flatMap((combatant) =>
    combatant.kind === 'hero' && !characterIds.includes(combatant.characterId) ? [combatant.id] : [],
  );
  return missing.length === 0 ? encounter : removeCombatants(encounter, missing);
}

export interface QueueEntry {
  readonly combatant: Combatant;
  /** Mit diesem Teilnehmer beginnt die nächste Runde */
  readonly startsNextRound: boolean;
}

/**
 * Die Warteschlange ab dem aktiven Teilnehmer: Wer dran war, reiht sich hinten wieder ein. Besiegte fallen heraus,
 * `visible` blendet aus, was der Betrachter nicht sehen darf – die Rundenmarke bleibt trotzdem an der richtigen Stelle.
 */
export function turnQueue(encounter: Encounter, visible: (combatant: Combatant) => boolean): readonly QueueEntry[] {
  const order = encounterOrder(encounter);
  const start = Math.max(
    0,
    order.findIndex((combatant) => combatant.id === encounter.turnId),
  );
  const rotated = [...order.slice(start), ...order.slice(0, start)];
  const wrapsAt = order.length - start;
  const queue: QueueEntry[] = [];
  let marked = false;
  rotated.forEach((combatant, index) => {
    if (isDefeated(combatant) || !visible(combatant)) {
      return;
    }
    const startsNextRound = !marked && index >= wrapsAt && queue.length > 0;
    marked ||= startsNextRound;
    queue.push({ combatant, startsNextRound });
  });
  return queue;
}
