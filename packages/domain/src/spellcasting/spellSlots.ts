import { assertValidCharacterLevel } from '../character/characterLevel';

/**
 * Zauberplätze pro Grad (Index 0 = 1. Grad) nach Zauberwirkerstufe – die Tabelle „Klassenkombinationen
 * für Zauberwirker“, identisch mit der Tabelle der Vollzauberer und in beiden Regelversionen gleich.
 */
const SLOTS_BY_CASTER_LEVEL: readonly (readonly number[])[] = [
  [2],
  [3],
  [4, 2],
  [4, 3],
  [4, 3, 2],
  [4, 3, 3],
  [4, 3, 3, 1],
  [4, 3, 3, 2],
  [4, 3, 3, 3, 1],
  [4, 3, 3, 3, 2],
  [4, 3, 3, 3, 2, 1],
  [4, 3, 3, 3, 2, 1],
  [4, 3, 3, 3, 2, 1, 1],
  [4, 3, 3, 3, 2, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 2, 1, 1, 1, 1],
  [4, 3, 3, 3, 3, 1, 1, 1, 1],
  [4, 3, 3, 3, 3, 2, 1, 1, 1],
  [4, 3, 3, 3, 3, 2, 2, 1, 1],
];

/** Zauberwirkerstufe 0 = keine Zauberplätze. */
export function spellSlotsForCasterLevel(casterLevel: number): readonly number[] {
  if (casterLevel === 0) {
    return [];
  }
  assertValidCharacterLevel(casterLevel);
  return SLOTS_BY_CASTER_LEVEL[casterLevel - 1] ?? [];
}

export interface PactMagicSlots {
  readonly count: number;
  /** Alle Paktplätze haben denselben Grad. */
  readonly slotLevel: number;
}

/** Hexenmeister-Tabelle: [ab Stufe, Anzahl, Grad] – in beiden Regelversionen gleich. */
const PACT_MAGIC_PROGRESSION: readonly (readonly [number, number, number])[] = [
  [17, 4, 5],
  [11, 3, 5],
  [9, 2, 5],
  [7, 2, 4],
  [5, 2, 3],
  [3, 2, 2],
  [2, 2, 1],
  [1, 1, 1],
];

export function pactMagicSlots(warlockLevel: number): PactMagicSlots {
  assertValidCharacterLevel(warlockLevel);
  const [, count, slotLevel] = PACT_MAGIC_PROGRESSION.find(([fromLevel]) => warlockLevel >= fromLevel) ?? [1, 1, 1];
  return { count, slotLevel };
}
