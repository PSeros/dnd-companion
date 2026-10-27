import { describe, expect, it } from 'vitest';
import { abilityModifier, InvalidAbilityScoreError } from './abilityScore';

describe('abilityModifier', () => {
  it.each([
    [1, -5],
    [3, -4],
    [8, -1],
    [9, -1],
    [10, 0],
    [11, 0],
    [12, 1],
    [15, 2],
    [20, 5],
    [30, 10],
  ])('Attributswert %i ergibt Modifikator %i', (score, expected) => {
    expect(abilityModifier(score)).toBe(expected);
  });

  it.each([0, 31, 10.5, Number.NaN])('lehnt ungültigen Attributswert %s ab', (score) => {
    expect(() => abilityModifier(score)).toThrow(InvalidAbilityScoreError);
  });
});
