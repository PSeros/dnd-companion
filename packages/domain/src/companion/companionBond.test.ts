import { describe, expect, it } from 'vitest';
import type { ResolvedBuild } from '../character/resolvedBuild';
import type { Monster } from '../compendium/monster';
import { bondedCreature, companionBondOf } from './companionBond';

const ABILITIES = { strength: 12, dexterity: 15, constitution: 12, intelligence: 3, wisdom: 12, charisma: 6 };

const WOLF = {
  armorClass: 13,
  hitPoints: 11,
  abilities: ABILITIES,
  savingThrows: { strength: 1, dexterity: 4, constitution: 1, intelligence: -4, wisdom: 1, charisma: -2 },
  skills: [
    { skill: 'perception', bonus: 3 },
    { skill: 'stealth', bonus: 4 },
  ],
  passivePerception: 13,
  traits: [{ name: 'Rudeltaktik', description: 'Vorteil', attack: null }],
  actions: [
    {
      name: 'Biss',
      description: 'Nahkampfwaffenangriff: +4 auf Treffer. Treffer: 7 (2W4+2) Stichschaden.',
      attack: {
        kind: 'melee',
        attackBonus: 4,
        reach: '1,5 m',
        damage: [{ average: 7, dice: '2W4+2', type: 'piercing' }],
      },
    },
  ],
  bonusActions: [],
  reactions: [],
} as unknown as Monster;

const BOND = { proficiencyBonus: 3, minimumHitPoints: 20 };

function buildWith(input: { readonly level: number; readonly bond: boolean }): ResolvedBuild {
  return {
    build: { classes: [{ level: input.level }] },
    classes: [{ details: { key: 'ranger' }, level: input.level }],
    features: input.bond
      ? [
          {
            feature: { characterClass: 'ranger', effects: [{ target: 'companion', effect: { hitPointsPerLevel: 4 } }] },
          },
        ]
      : [],
  } as unknown as ResolvedBuild;
}

describe('companionBondOf', () => {
  it('Given ein Waldläufer der Stufe 5 mit dem Merkmal, When der Bund entsteht, Then gelten ÜB 3 und 20 TP', () => {
    expect(companionBondOf(buildWith({ level: 5, bond: true }))).toEqual({ proficiencyBonus: 3, minimumHitPoints: 20 });
  });

  it('Given kein Merkmal, When der Bund entsteht, Then gibt es keinen', () => {
    expect(companionBondOf(buildWith({ level: 5, bond: false }))).toBeNull();
  });
});

describe('bondedCreature', () => {
  it('addiert den Übungsbonus zur RK', () => {
    expect(bondedCreature(WOLF, BOND).armorClass).toBe(16);
  });

  it('nimmt das höhere Maximum aus eigenen TP und Bund', () => {
    expect(bondedCreature(WOLF, BOND).hitPoints).toBe(20);
  });

  it('behält eigene TP, wenn sie höher sind', () => {
    expect(bondedCreature(WOLF, { ...BOND, minimumHitPoints: 8 }).hitPoints).toBe(11);
  });

  it('addiert den Übungsbonus zu Angriff und Schaden', () => {
    const attack = bondedCreature(WOLF, BOND).actions[0]?.attack;

    expect([attack?.attackBonus, attack?.damage[0]]).toEqual([7, { average: 10, dice: '2W4+5', type: 'piercing' }]);
  });

  it('schreibt die neuen Werte auch in den Text', () => {
    expect(bondedCreature(WOLF, BOND).actions[0]?.description).toBe(
      'Nahkampfwaffenangriff: +7 auf Treffer. Treffer: 10 (2W4+5) Stichschaden.',
    );
  });

  it('erhöht nur geübte Rettungswürfe', () => {
    const { savingThrows } = bondedCreature(WOLF, BOND);

    expect([savingThrows.dexterity, savingThrows.strength]).toEqual([7, 1]);
  });

  it('erhöht Fertigkeiten und die passive Wahrnehmung', () => {
    const creature = bondedCreature(WOLF, BOND);

    expect([creature.skills.map(({ bonus }) => bonus), creature.passivePerception]).toEqual([[6, 7], 16]);
  });

  it('lässt Merkmale ohne Angriff unverändert', () => {
    expect(bondedCreature(WOLF, BOND).traits).toEqual(WOLF.traits);
  });
});
