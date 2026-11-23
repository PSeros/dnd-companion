import { ROUNDS_PER_HOUR, ROUNDS_PER_MINUTE } from '@dnd/domain';

/** Gespeichert wird in Runden (1 Runde = 6 Sekunden); eingetippt und gezeigt auch in Minuten und Stunden. */
export const DURATION_UNITS = ['rounds', 'minutes', 'hours'] as const;
export type DurationUnit = (typeof DURATION_UNITS)[number];

export interface DurationAmount {
  readonly amount: number;
  readonly unit: DurationUnit;
}

const ROUNDS_PER_UNIT: Readonly<Record<DurationUnit, number>> = {
  rounds: 1,
  minutes: ROUNDS_PER_MINUTE,
  hours: ROUNDS_PER_HOUR,
};

/** Höchstens 24 Stunden */
const MAX_ROUNDS = 24 * ROUNDS_PER_HOUR;

/** Die größte Einheit, in der die Dauer glatt aufgeht: 600 Runden = 1 Stunde, 15 Runden bleiben Runden. */
export function durationAmountOf(rounds: number): DurationAmount {
  const unit = DURATION_UNITS.findLast((candidate) => rounds % ROUNDS_PER_UNIT[candidate] === 0) ?? 'rounds';
  return { amount: rounds / ROUNDS_PER_UNIT[unit], unit };
}

export function roundsOf({ amount, unit }: DurationAmount): number {
  return amount * ROUNDS_PER_UNIT[unit];
}

/** Wie viel in dieser Einheit höchstens geht */
export function maximumAmount(unit: DurationUnit): number {
  return MAX_ROUNDS / ROUNDS_PER_UNIT[unit];
}

/** Restdauer zum Lesen: unter einer Minute in Runden, sonst in angefangenen Minuten, ab einer Stunde mit Stunden */
export type RemainingDuration =
  | { readonly unit: 'rounds' | 'minutes'; readonly count: number }
  | { readonly unit: 'hours'; readonly count: number; readonly minutes: number };

export function remainingDurationOf(rounds: number): RemainingDuration {
  if (rounds < ROUNDS_PER_MINUTE) {
    return { unit: 'rounds', count: rounds };
  }
  const minutes = Math.ceil(rounds / ROUNDS_PER_MINUTE);
  return minutes < 60
    ? { unit: 'minutes', count: minutes }
    : { unit: 'hours', count: Math.floor(minutes / 60), minutes: minutes % 60 };
}
