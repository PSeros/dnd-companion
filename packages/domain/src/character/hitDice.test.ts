import { describe, expect, it } from 'vitest';
import { fixedHitPointsPerLevel, regainHitDice } from './hitDice';

describe('regainHitDice', () => {
  const pools = [
    { die: 8, total: 3 },
    { die: 10, total: 2 },
  ] as const;

  it('gibt die größten Trefferwürfel zuerst zurück', () => {
    const { regained } = regainHitDice(pools, { 8: 3, 10: 1 }, 2);

    expect(regained).toEqual([
      { die: 10, amount: 1 },
      { die: 8, amount: 1 },
    ]);
  });

  it('gibt nicht mehr zurück als verbraucht wurde', () => {
    const { spent } = regainHitDice(pools, { 8: 1 }, 5);

    expect(spent).toEqual({ 8: 0 });
  });
});

describe('fixedHitPointsPerLevel', () => {
  it.each([
    [6, 4],
    [8, 5],
    [10, 6],
    [12, 7],
  ] as const)('W%i ergibt %i TP pro Stufe', (die, expected) => {
    expect(fixedHitPointsPerLevel(die)).toBe(expected);
  });
});
