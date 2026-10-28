import { describe, expect, it } from 'vitest';
import { InvalidCharacterLevelError } from '../character/characterLevel';
import { pactMagicSlots, spellSlotsForCasterLevel } from './spellSlots';

describe('spellSlotsForCasterLevel', () => {
  it.each([
    [0, []],
    [1, [2]],
    [3, [4, 2]],
    [5, [4, 3, 2]],
    [9, [4, 3, 3, 3, 1]],
    [17, [4, 3, 3, 3, 2, 1, 1, 1, 1]],
    [20, [4, 3, 3, 3, 3, 2, 2, 1, 1]],
  ])('Zauberwirkerstufe %i ergibt %j', (casterLevel, expected) => {
    expect(spellSlotsForCasterLevel(casterLevel)).toEqual(expected);
  });

  it('lehnt Zauberwirkerstufen über 20 ab', () => {
    expect(() => spellSlotsForCasterLevel(21)).toThrow(InvalidCharacterLevelError);
  });
});

describe('pactMagicSlots', () => {
  it.each([
    [1, { count: 1, slotLevel: 1 }],
    [2, { count: 2, slotLevel: 1 }],
    [3, { count: 2, slotLevel: 2 }],
    [6, { count: 2, slotLevel: 3 }],
    [9, { count: 2, slotLevel: 5 }],
    [11, { count: 3, slotLevel: 5 }],
    [20, { count: 4, slotLevel: 5 }],
  ])('Hexenmeisterstufe %i ergibt %j', (level, expected) => {
    expect(pactMagicSlots(level)).toEqual(expected);
  });
});
