import { describe, expect, it } from 'vitest';
import type { AbilityScores } from '../abilities/abilityScore';
import { abilityScoresFitMethod, pointBuyCost, rollAbilityScore } from './abilityScoreGeneration';

const scores = (...values: number[]): AbilityScores => ({
  strength: values[0] ?? 8,
  dexterity: values[1] ?? 8,
  constitution: values[2] ?? 8,
  intelligence: values[3] ?? 8,
  wisdom: values[4] ?? 8,
  charisma: values[5] ?? 8,
});

describe('pointBuyCost', () => {
  it('Given 15, 14, 13, 12, 10, 8, When die Kosten berechnet werden, Then sind es genau 27 Punkte', () => {
    const cost = pointBuyCost(scores(15, 14, 13, 12, 10, 8));

    expect(cost).toBe(27);
  });

  it('Given einen Wert über 15, When die Kosten berechnet werden, Then gibt es keinen Preis', () => {
    const cost = pointBuyCost(scores(16, 8, 8, 8, 8, 8));

    expect(cost).toBeNull();
  });
});

describe('abilityScoresFitMethod', () => {
  it.each([
    ['pointBuy', scores(15, 15, 15, 8, 8, 8), true],
    ['pointBuy', scores(15, 15, 15, 9, 8, 8), false],
    ['standardArray', scores(8, 10, 12, 13, 14, 15), true],
    ['standardArray', scores(15, 15, 13, 12, 10, 8), false],
    ['rolled', scores(18, 3, 10, 10, 10, 10), true],
    ['rolled', scores(19, 10, 10, 10, 10, 10), false],
    ['manual', scores(20, 1, 10, 10, 10, 10), true],
  ] as const)('%s mit %j → %s', (method, values, valid) => {
    expect(abilityScoresFitMethod(method, values)).toBe(valid);
  });
});

describe('rollAbilityScore', () => {
  it('Given vier Würfe, When gewürfelt wird, Then fällt der niedrigste weg', () => {
    const faces = [3, 6, 1, 5];

    const roll = rollAbilityScore(() => faces.shift() ?? 1);

    expect(roll).toEqual({ faces: [3, 6, 1, 5], kept: [true, true, false, true], total: 14 });
  });
});
