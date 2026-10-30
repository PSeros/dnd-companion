import { describe, expect, it } from 'vitest';
import type { Item, WeaponStats } from '../compendium/item';
import { isTrainedWith, weaponAttackOf } from './weaponAttack';

function aWeapon(name: string, stats: Partial<WeaponStats>, changes: Partial<Item> = {}): Item {
  return {
    id: `srd51:${name}`,
    slug: name,
    source: 'srd51',
    edition: '2014',
    name,
    category: 'weapon',
    rarity: null,
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: null,
    weight: 1,
    bundle: 1,
    weapon: {
      category: 'simple',
      kind: 'melee',
      damage: { dice: '1W6', type: 'slashing' },
      versatileDice: null,
      range: null,
      properties: [],
      propertiesText: '',
      mastery: null,
      ...stats,
    },
    armor: null,
    bonus: null,
    container: null,
    contents: [],
    charges: null,
    changes: [],
    description: '',
    ...changes,
  };
}

const sheet = {
  abilities: {
    strength: { score: 16, modifier: 3 },
    dexterity: { score: 12, modifier: 1 },
    constitution: { score: 16, modifier: 3 },
    intelligence: { score: 10, modifier: 0 },
    wisdom: { score: 12, modifier: 1 },
    charisma: { score: 8, modifier: -1 },
  },
  proficiencyBonus: 3,
  attackRolls: { bonus: 0, dice: [], mode: 'normal' as const, autoFail: false },
};

const longsword = aWeapon('Langschwert', {
  category: 'martial',
  damage: { dice: '1W8', type: 'slashing' },
  versatileDice: '1W10',
  properties: ['versatile'],
});

describe('weaponAttackOf', () => {
  it('Given ein Langschwert und Stärke 16, When angegriffen wird, Then +6 und 1W8+3, zweihändig 1W10+3', () => {
    const result = weaponAttackOf(longsword, sheet, { proficient: true });

    expect(result).toEqual({
      ability: 'strength',
      proficient: true,
      attackBonus: 6,
      damage: { dice: '1W8', modifier: 3, type: 'slashing' },
      versatileDamage: { dice: '1W10', modifier: 3, type: 'slashing' },
    });
  });

  it('Given eine schwere Armbrust, When angegriffen wird, Then zählt Geschicklichkeit', () => {
    const crossbow = aWeapon('Schwere Armbrust', { kind: 'ranged', damage: { dice: '1W10', type: 'piercing' } });

    expect(weaponAttackOf(crossbow, sheet, { proficient: true })?.attackBonus).toBe(4);
  });

  it('Given ein Dolch mit Finesse, When angegriffen wird, Then zählt das bessere Attribut', () => {
    const dagger = aWeapon('Dolch', { properties: ['finesse', 'light', 'thrown'] });

    expect(weaponAttackOf(dagger, sheet, { proficient: true })?.ability).toBe('strength');
  });

  it('Given eine Waffe +2 ohne Übung, When angegriffen wird, Then zählt der Bonus, der Übungsbonus nicht', () => {
    const magic = aWeapon('Streitaxt', {}, { bonus: 2, rarity: 'rare' });

    const result = weaponAttackOf(magic, sheet, { proficient: false });

    expect([result?.attackBonus, result?.damage?.modifier]).toEqual([5, 5]);
  });
});

describe('isTrainedWith', () => {
  it.each([
    ['Einfache Waffen, Kriegswaffen', longsword, true],
    ['Einfache Waffen', longsword, false],
    ['Einfache Waffen, Handarmbrüste, Langschwerter, Rapiere, Kurzschwerter', longsword, true],
    ['Dolche, Kampfstäbe, leichte Armbrüste, Schleudern, Wurfpfeile', aWeapon('Armbrust (leicht)', {}), true],
    ['Dolche, Kampfstäbe, leichte Armbrüste, Schleudern, Wurfpfeile', aWeapon('Schwere Armbrust', {}), false],
    ['Dolche, Kampfstäbe, Knüppel', aWeapon('Zweihandknüppel', {}), false],
    ['Einfache Waffen, Handarmbrüste', aWeapon('Armbrust (Handarmbrust)', { category: 'martial' }), true],
    ['Einfache Waffen, Handarmbrüste', aWeapon('Armbrust (schwer)', { category: 'martial' }), false],
    [
      'Einfache Waffen und Kriegswaffen mit der Eigenschaft Finesse oder Leicht',
      aWeapon('Rapier', { category: 'martial', properties: ['finesse'] }),
      true,
    ],
    ['Einfache Waffen und Kriegswaffen mit der Eigenschaft Leicht', longsword, false],
  ] as const)('Given „%s“, When %s geprüft wird, Then geübt = %s', (text, weapon, expected) => {
    expect(isTrainedWith(weapon, [text])).toBe(expected);
  });
});
