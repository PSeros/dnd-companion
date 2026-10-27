import { describe, expect, it } from 'vitest';
import { InvalidCharacterLevelError } from '../character/characterLevel';
import { proficiencyBonus } from './proficiencyBonus';

describe('proficiencyBonus', () => {
  it.each([
    [1, 2],
    [4, 2],
    [5, 3],
    [8, 3],
    [9, 4],
    [12, 4],
    [13, 5],
    [16, 5],
    [17, 6],
    [20, 6],
  ])('Stufe %i ergibt Übungsbonus +%i', (level, expected) => {
    expect(proficiencyBonus(level)).toBe(expected);
  });

  it.each([0, 21, 2.5])('lehnt ungültige Stufe %s ab', (level) => {
    expect(() => proficiencyBonus(level)).toThrow(InvalidCharacterLevelError);
  });
});
