export interface InitiativeEntry {
  readonly id: string;
  /** null = noch nicht gewürfelt; solche Teilnehmer stehen hinten */
  readonly initiative: number | null;
  /** Geschicklichkeitswert – entscheidet bei Gleichstand */
  readonly dexterity: number;
}

/** Absteigend nach Initiative, bei Gleichstand nach Geschicklichkeit; danach bleibt die Eingabereihenfolge. */
export function initiativeOrder<T extends InitiativeEntry>(entries: readonly T[]): readonly T[] {
  return [...entries].sort(
    (a, b) => (b.initiative ?? -Infinity) - (a.initiative ?? -Infinity) || b.dexterity - a.dexterity,
  );
}

export interface TurnPosition {
  readonly round: number;
  /** Index in der Initiative-Reihenfolge */
  readonly turnIndex: number;
}

export const FIRST_TURN: TurnPosition = { round: 1, turnIndex: 0 };

export function nextTurn(position: TurnPosition, combatantCount: number): TurnPosition {
  const turnIndex = position.turnIndex + 1;
  return turnIndex >= combatantCount ? { round: position.round + 1, turnIndex: 0 } : { ...position, turnIndex };
}
