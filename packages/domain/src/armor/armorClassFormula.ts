import type { Ability } from '../abilities/abilityScore';

/**
 * Eine Möglichkeit, die Rüstungsklasse zu bestimmen, z. B. Lederrüstung (11 + GES), Plattenpanzer (18),
 * Ungerüstete Verteidigung (10 + GES + KON). Gelten mehrere, zählt die beste.
 */
export interface ArmorClassFormula {
  readonly name: string;
  readonly base: number;
  readonly abilities: readonly Ability[];
  /** Obergrenze für die Summe der Attributsmodifikatoren (mittelschwere Rüstung: 2) */
  readonly abilityBonusCap?: number;
}

export const UNARMORED: ArmorClassFormula = { name: 'Ungerüstet', base: 10, abilities: ['dexterity'] };

export function armorClassFrom(formula: ArmorClassFormula, modifiers: Readonly<Record<Ability, number>>): number {
  const bonus = formula.abilities.reduce((sum, ability) => sum + modifiers[ability], 0);
  return formula.base + Math.min(bonus, formula.abilityBonusCap ?? Number.POSITIVE_INFINITY);
}
