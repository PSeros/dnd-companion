import type { RandomSource } from '@dnd/application';

/** Gibt vorher festgelegte Würfelergebnisse in Reihenfolge zurück. */
export class ScriptedRandomSource implements RandomSource {
  private readonly pending: number[];

  constructor(results: readonly number[]) {
    this.pending = [...results];
  }

  /** Weitere Ergebnisse hinten anstellen, etwa für den nächsten Schritt eines Tests */
  enqueue(results: readonly number[]): void {
    this.pending.push(...results);
  }

  integerBetween(min: number, max: number): number {
    const next = this.pending.shift();
    if (next === undefined) {
      throw new Error('ScriptedRandomSource: keine weiteren Würfelergebnisse vorgegeben');
    }
    if (next < min || next > max) {
      throw new Error(`ScriptedRandomSource: ${next} liegt nicht in [${min}, ${max}]`);
    }
    return next;
  }
}
