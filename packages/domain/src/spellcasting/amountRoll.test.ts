import { describe, expect, it } from 'vitest';
import { isAmountRoll, rollAtLevel, rollPromptOf } from './amountRoll';

const FIRST = { spellLevel: 1, slotLevel: 1 };
const THIRD = { spellLevel: 1, slotLevel: 3 };

describe('rollPromptOf', () => {
  const cure = { dice: '1W8', dicePerSlotAbove: 1, ability: 'spellcasting' } as const;

  it('Given Wunden heilen auf dem 1. Grad, Then sind es 1W8 plus Modifikator', () => {
    expect(rollPromptOf(cure, { cast: FIRST, modifier: 3 })).toEqual({
      dice: '1W8',
      bonus: 3,
      openModifier: false,
      half: false,
      bonusAfterHalf: 0,
    });
  });

  it('Given Wunden heilen auf dem 3. Grad, Then kommen zwei Würfel dazu', () => {
    expect(rollPromptOf(cure, { cast: THIRD, modifier: 3 }).dice).toBe('3W8');
  });

  it('Given Falsches Leben auf dem 3. Grad, Then wächst nur die Zahl', () => {
    const { dice, bonus } = rollPromptOf(
      { dice: '1W4', bonus: 4, bonusPerSlotAbove: 5 },
      { cast: THIRD, modifier: null },
    );

    expect([dice, bonus]).toEqual(['1W4', 14]);
  });

  it('Given kein bekannter Modifikator, Then bleibt er offen', () => {
    expect(rollPromptOf(cure, { cast: FIRST, modifier: null }).openModifier).toBe(true);
  });
});

describe('rollAtLevel', () => {
  it('Given Durchschnaufen, When der Kämpfer Stufe 5 hat, Then kommen 5 dazu', () => {
    expect(rollAtLevel({ dice: '1W10', perLevel: 1 }, 5)).toEqual({ dice: '1W10', bonus: 5 });
  });

  it('Given Würfel nach Stufe, When Stufe 13 erreicht ist, Then gilt der höchste erreichte Schritt', () => {
    const roll = {
      diceByLevel: [
        [1, '1W8'],
        [7, '2W8'],
        [13, '3W8'],
        [18, '4W8'],
      ],
    } as const;

    expect(rollAtLevel(roll, 13)).toEqual({ dice: '3W8' });
  });
});

describe('isAmountRoll', () => {
  it('lehnt Text ab, der kein Würfel ist', () => {
    expect(isAmountRoll({ dice: 'viel' })).toBe(false);
  });
});
