import { describe, expect, it } from 'vitest';
import { armorClassFrom, UNARMORED } from './armorClassFormula';

const MODIFIERS = { strength: 1, dexterity: 3, constitution: 2, intelligence: 0, wisdom: 1, charisma: -1 };

describe('armorClassFrom', () => {
  it('rechnet ungerüstet 10 + GES', () => {
    expect(armorClassFrom(UNARMORED, MODIFIERS)).toBe(13);
  });

  it('begrenzt den Attributsbonus bei mittelschwerer Rüstung', () => {
    const halfPlate = { name: 'Plattenharnisch', base: 15, abilities: ['dexterity'], abilityBonusCap: 2 } as const;

    expect(armorClassFrom(halfPlate, MODIFIERS)).toBe(17);
  });

  it('addiert bei Ungerüsteter Verteidigung mehrere Attribute', () => {
    const unarmoredDefense = {
      name: 'Ungerüstete Verteidigung',
      base: 10,
      abilities: ['dexterity', 'constitution'],
    } as const;

    expect(armorClassFrom(unarmoredDefense, MODIFIERS)).toBe(15);
  });
});
