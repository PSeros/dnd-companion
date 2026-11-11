import { describe, expect, it } from 'vitest';
import { resolveScaledChange, type ScaleContext } from './scaledChange';

const modifiers = { strength: 3, dexterity: 1, constitution: 2, intelligence: 0, wisdom: 1, charisma: 4 };
const atLevel = (level: number): ScaleContext => ({ level, modifiers });

const RAGE_DAMAGE = {
  change: { kind: 'weaponBonus', attack: 0, damage: 0, when: 'strengthMeleeWeapon' },
  value: {
    kind: 'steps',
    steps: [
      [1, 2],
      [9, 3],
      [16, 4],
    ],
  },
} as const;

describe('resolveScaledChange', () => {
  it('Given Kampfrausch-Schaden auf Stufe 9, Then ist der Schadensbonus 3', () => {
    expect(resolveScaledChange(RAGE_DAMAGE, atLevel(9))).toEqual({
      kind: 'weaponBonus',
      attack: 0,
      damage: 3,
      when: 'strengthMeleeWeapon',
    });
  });

  it('Given Inspirationswürfel auf Stufe 5, Then ist es ein W8', () => {
    const inspiration = {
      change: { kind: 'd20Dice', scope: {}, dice: '1W6' },
      value: {
        kind: 'steps',
        steps: [
          [1, '1W6'],
          [5, '1W8'],
          [10, '1W10'],
          [15, '1W12'],
        ],
      },
    } as const;

    expect(resolveScaledChange(inspiration, atLevel(5))).toEqual({ kind: 'd20Dice', scope: {}, dice: '1W8' });
  });

  it('Given eine Stufe unter dem ersten Schritt, Then gibt es keine Änderung', () => {
    const movement = {
      change: { kind: 'stat', stat: 'speed', operation: 'add', value: 0 },
      value: {
        kind: 'steps',
        steps: [
          [2, 3],
          [6, 4.5],
        ],
      },
    } as const;

    expect(resolveScaledChange(movement, atLevel(1))).toBeNull();
  });

  it('Given Aura des Schutzes mit Charisma 18, Then kommt +4 auf Rettungswürfe', () => {
    const aura = {
      change: { kind: 'd20Bonus', scope: { test: 'savingThrow' }, amount: 0 },
      value: { kind: 'abilityModifier', ability: 'charisma', minimum: 1 },
    } as const;

    expect(resolveScaledChange(aura, atLevel(6))).toEqual({
      kind: 'd20Bonus',
      scope: { test: 'savingThrow' },
      amount: 4,
    });
  });

  it('Given ein negativer Modifikator und Mindestwert 1, Then gilt 1', () => {
    const weapon = {
      change: { kind: 'd20Bonus', scope: { test: 'attackRoll' }, amount: 0 },
      value: { kind: 'abilityModifier', ability: 'intelligence', minimum: 1 },
    } as const;

    expect(resolveScaledChange(weapon, atLevel(3))).toEqual({
      kind: 'd20Bonus',
      scope: { test: 'attackRoll' },
      amount: 1,
    });
  });
});
