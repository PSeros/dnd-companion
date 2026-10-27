import { describe, expect, it } from 'vitest';
import { ScriptedRandomSource } from './scriptedRandomSource';

describe('ScriptedRandomSource', () => {
  it('liefert die vorgegebenen Ergebnisse in Reihenfolge', () => {
    const random = new ScriptedRandomSource([4, 17]);

    const results = [random.integerBetween(1, 20), random.integerBetween(1, 20)];

    expect(results).toEqual([4, 17]);
  });

  it('meldet einen Fehler, wenn ein Ergebnis außerhalb des Würfelbereichs liegt', () => {
    const random = new ScriptedRandomSource([7]);

    expect(() => random.integerBetween(1, 6)).toThrow(/nicht in \[1, 6\]/);
  });
});
