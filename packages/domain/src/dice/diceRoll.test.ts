import { describe, expect, it } from 'vitest';
import { parseDiceExpression } from './diceExpression';
import { combineRollModes, rollD20, rollDice, type RollDie } from './diceRoll';

/** Liefert die vorgegebenen Augenzahlen der Reihe nach. */
function scriptedDie(...faces: number[]): RollDie {
  const pending = [...faces];
  return (sides) => {
    const face = pending.shift();
    if (face === undefined || face < 1 || face > sides) {
      throw new Error(`Kein passendes Ergebnis für W${sides} vorgegeben`);
    }
    return face;
  };
}

describe('rollDice', () => {
  it('summiert Würfel und Modifikator', () => {
    const roll = rollDice(parseDiceExpression('2W6+3'), scriptedDie(4, 5));

    expect(roll.total).toBe(12);
  });

  it('zieht negative Würfelgruppen ab', () => {
    const roll = rollDice(parseDiceExpression('1W8-1W4'), scriptedDie(6, 3));

    expect(roll.total).toBe(3);
  });

  it('wertet bei „die höchsten 3 behalten“ den niedrigsten Würfel nicht', () => {
    const roll = rollDice(parseDiceExpression('4W6kh3'), scriptedDie(2, 6, 1, 5));

    expect(roll.terms[0]).toEqual({ faces: [2, 6, 1, 5], kept: [true, true, false, true], subtotal: 13 });
  });

  it('wertet bei „die niedrigsten behalten“ nur die niedrigsten Würfel', () => {
    const roll = rollDice(parseDiceExpression('2W20kl1'), scriptedDie(15, 4));

    expect(roll.total).toBe(4);
  });

  it('behält bei gleichen Augenzahlen nur so viele Würfel wie verlangt', () => {
    const roll = rollDice(parseDiceExpression('2W20kl1'), scriptedDie(7, 7));

    expect(roll.total).toBe(7);
  });
});

describe('rollD20', () => {
  it('würfelt normal genau einmal', () => {
    const roll = rollD20('normal', scriptedDie(13));

    expect(roll).toEqual({ mode: 'normal', faces: [13], natural: 13 });
  });

  it('nimmt im Vorteil das höhere Ergebnis', () => {
    const roll = rollD20('advantage', scriptedDie(4, 17));

    expect(roll.natural).toBe(17);
  });

  it('nimmt im Nachteil das niedrigere Ergebnis', () => {
    const roll = rollD20('disadvantage', scriptedDie(4, 17));

    expect(roll.natural).toBe(4);
  });
});

describe('combineRollModes', () => {
  it.each([
    [[], 'normal'],
    [['advantage', 'advantage'], 'advantage'],
    [['disadvantage'], 'disadvantage'],
    [['advantage', 'advantage', 'disadvantage'], 'normal'],
  ] as const)('%j ergibt %s', (modes, expected) => {
    expect(combineRollModes(modes)).toBe(expected);
  });
});
