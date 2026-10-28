/**
 * Wie schnell eine Klasse Zauberplätze erhält: Vollzauberer (Barde, Kleriker …), Halbzauberer (Paladin,
 * Waldläufer), Drittelzauberer (Unterklassen wie Arkaner Betrüger) und Paktmagie (Hexenmeister, eigener Pool).
 */
export const SPELLCASTING_PROGRESSIONS = ['full', 'half', 'third', 'pact'] as const;
export type SpellcastingProgression = (typeof SPELLCASTING_PROGRESSIONS)[number];

export interface SpellcastingClassLevel {
  readonly progression: SpellcastingProgression;
  readonly level: number;
}

export interface SpellcastingStatsInput {
  readonly proficiencyBonus: number;
  readonly abilityModifier: number;
}

export function spellSaveDc({ proficiencyBonus, abilityModifier }: SpellcastingStatsInput): number {
  return 8 + proficiencyBonus + abilityModifier;
}

export function spellAttackBonus({ proficiencyBonus, abilityModifier }: SpellcastingStatsInput): number {
  return proficiencyBonus + abilityModifier;
}
