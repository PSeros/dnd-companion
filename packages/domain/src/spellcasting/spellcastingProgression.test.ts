import { describe, expect, it } from 'vitest';
import { spellAttackBonus, spellSaveDc } from './spellcastingProgression';

describe('Zauberwerte', () => {
  it('berechnet den Zauberrettungswurf-SG als 8 + Übungsbonus + Modifikator', () => {
    expect(spellSaveDc({ proficiencyBonus: 3, abilityModifier: 4 })).toBe(15);
  });

  it('berechnet den Zauberangriffsbonus als Übungsbonus + Modifikator', () => {
    expect(spellAttackBonus({ proficiencyBonus: 3, abilityModifier: 4 })).toBe(7);
  });
});
