import { describe, expect, it } from 'vitest';
import type { SpellHealing } from '../sheet/derivedSheet';
import { rollPromptOf } from './amountRoll';
import { healingBonusOf, withSpellHealing } from './spellHealing';

const discipleOfLife: SpellHealing = { bonuses: [{ base: 2, perSpellLevel: 1 }], maximized: false };
const slotsOnly: SpellHealing = { bonuses: [{ base: 2, perSpellLevel: 1, slotOnly: true }], maximized: false };
const supremeHealing: SpellHealing = { ...discipleOfLife, maximized: true };

const third = { cast: { spellLevel: 1, slotLevel: 3 }, withSlot: true };
const withoutSlot = { cast: { spellLevel: 1, slotLevel: null }, withSlot: false };

describe('healingBonusOf', () => {
  it('Given Jünger des Lebens, When der 3. Grad gewirkt wird, Then sind es 2 + 3', () => {
    expect(healingBonusOf(discipleOfLife, third)).toBe(5);
  });

  it('Given die Fassung von 2014, When ohne Platz gewirkt wird, Then zählt der Zaubergrad', () => {
    expect(healingBonusOf(discipleOfLife, withoutSlot)).toBe(3);
  });

  it('Given die Fassung von 2024, When ohne Platz gewirkt wird, Then gibt es keinen Bonus', () => {
    expect(healingBonusOf(slotsOnly, withoutSlot)).toBe(0);
  });

  it('Given ein Zaubertrick, Then gibt es keinen Bonus', () => {
    expect(healingBonusOf(discipleOfLife, { cast: { spellLevel: 0, slotLevel: null }, withSlot: false })).toBe(0);
  });
});

describe('withSpellHealing', () => {
  const cure = rollPromptOf(
    { dice: '1W8', dicePerSlotAbove: 1, ability: 'spellcasting' },
    { cast: third.cast, modifier: 4 },
  );

  it('Given Jünger des Lebens, Then kommt der Bonus zum Modifikator', () => {
    const { dice, bonus } = withSpellHealing(cure, discipleOfLife, third);

    expect([dice, bonus]).toEqual(['3W8', 9]);
  });

  it('Given Höchste Heilung, Then zählen 3W8 als 24', () => {
    const { dice, bonus } = withSpellHealing(cure, supremeHealing, third);

    expect([dice, bonus]).toEqual([null, 33]);
  });

  it('Given Vampirgriff mit Höchster Heilung, Then bleiben die Würfel und der Bonus kommt nach dem Halbieren', () => {
    const cast = { spellLevel: 3, slotLevel: 3 };
    const drain = rollPromptOf({ dice: '3W6', half: true }, { cast, modifier: null });

    const { dice, bonus, bonusAfterHalf } = withSpellHealing(drain, supremeHealing, { cast, withSlot: true });

    expect([dice, bonus, bonusAfterHalf]).toEqual(['3W6', 0, 5]);
  });
});
