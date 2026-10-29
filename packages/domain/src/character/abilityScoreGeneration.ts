import { ABILITIES, type AbilityScores } from '../abilities/abilityScore';
import { parseDiceExpression } from '../dice/diceExpression';
import { type RollDie, rollDice } from '../dice/diceRoll';

/** Wie die sechs Grundwerte entstehen: Punktekauf, Standardreihe, 4W6 würfeln oder frei eingetragen */
export const ABILITY_SCORE_METHODS = ['pointBuy', 'standardArray', 'rolled', 'manual'] as const;
export type AbilityScoreMethod = (typeof ABILITY_SCORE_METHODS)[number];

export const POINT_BUY_BUDGET = 27;
export const POINT_BUY_MIN = 8;
export const POINT_BUY_MAX = 15;
const POINT_BUY_COSTS: readonly number[] = [0, 1, 2, 3, 4, 5, 7, 9];

export const STANDARD_ARRAY: readonly number[] = [15, 14, 13, 12, 10, 8];

const ROLLED_MIN = 3;
const ROLLED_MAX = 18;
const MANUAL_MIN = 1;
const MANUAL_MAX = 30;

/** Ausgangswerte vor jeder Methode: beim Punktekauf kostet 8 nichts. */
export const BASE_ABILITY_SCORES: AbilityScores = {
  strength: 8,
  dexterity: 8,
  constitution: 8,
  intelligence: 8,
  wisdom: 8,
  charisma: 8,
};

/** Verbrauchte Punkte beim Punktekauf; null, wenn ein Wert außerhalb von 8–15 liegt */
export function pointBuyCost(scores: AbilityScores): number | null {
  const costs = ABILITIES.map((ability) => POINT_BUY_COSTS[scores[ability] - POINT_BUY_MIN]);
  return costs.every((cost) => cost !== undefined) ? costs.reduce<number>((sum, cost) => sum + (cost ?? 0), 0) : null;
}

/** Die Werte sind eine Verteilung der Standardreihe 15, 14, 13, 12, 10, 8. */
export function usesStandardArray(scores: AbilityScores): boolean {
  const sorted = ABILITIES.map((ability) => scores[ability]).sort((a, b) => b - a);
  return sorted.every((score, index) => score === STANDARD_ARRAY[index]);
}

export function abilityScoresFitMethod(method: AbilityScoreMethod, scores: AbilityScores): boolean {
  switch (method) {
    case 'pointBuy': {
      const cost = pointBuyCost(scores);
      return cost !== null && cost <= POINT_BUY_BUDGET;
    }
    case 'standardArray':
      return usesStandardArray(scores);
    case 'rolled':
      return allBetween(scores, ROLLED_MIN, ROLLED_MAX);
    case 'manual':
      return allBetween(scores, MANUAL_MIN, MANUAL_MAX);
  }
}

function allBetween(scores: AbilityScores, min: number, max: number): boolean {
  return ABILITIES.every(
    (ability) => Number.isInteger(scores[ability]) && scores[ability] >= min && scores[ability] <= max,
  );
}

export interface AbilityScoreRoll {
  readonly faces: readonly number[];
  /** Der niedrigste Würfel zählt nicht. */
  readonly kept: readonly boolean[];
  readonly total: number;
}

const FOUR_D6_DROP_LOWEST = parseDiceExpression('4W6kh3');

/** Ein Attributswert nach der Würfelmethode: 4W6, der niedrigste fällt weg. */
export function rollAbilityScore(rollDie: RollDie): AbilityScoreRoll {
  const { terms, total } = rollDice(FOUR_D6_DROP_LOWEST, rollDie);
  const [term] = terms;
  return { faces: term?.faces ?? [], kept: term?.kept ?? [], total };
}
