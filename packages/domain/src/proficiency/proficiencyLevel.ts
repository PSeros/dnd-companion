export const PROFICIENCY_LEVELS = ['none', 'half', 'proficient', 'expertise'] as const;

/** `half` = halber Übungsbonus (z. B. Alleskönner), `expertise` = doppelter Übungsbonus */
export type ProficiencyLevel = (typeof PROFICIENCY_LEVELS)[number];

const MULTIPLIERS: Readonly<Record<ProficiencyLevel, number>> = { none: 0, half: 0.5, proficient: 1, expertise: 2 };

/** Was die Übung zum Wurf beiträgt; der halbe Übungsbonus wird abgerundet. */
export function proficiencyContribution(level: ProficiencyLevel, proficiencyBonus: number): number {
  return Math.floor(MULTIPLIERS[level] * proficiencyBonus);
}
