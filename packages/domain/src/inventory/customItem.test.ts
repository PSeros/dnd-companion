import { describe, expect, it } from 'vitest';
import type { WeaponStats } from '../compendium/item';
import { validCustomItem } from './customItem';
import type { CustomItem } from './inventory';
import { InvalidInventoryEntryError } from './inventoryCommands';

const letter: CustomItem = {
  name: '  Versiegelter Brief ',
  category: 'gear',
  rarity: null,
  weight: null,
  attunement: false,
  cost: null,
  charges: null,
  container: false,
  weapon: null,
  armor: null,
  bonus: null,
  changes: [],
  description: 'An Hauptmann Grimsdottir.',
};

const fang: CustomItem = {
  ...letter,
  name: 'Giftzahn',
  category: 'weapon',
  rarity: 'rare',
  bonus: 1,
  weapon: fangWeapon(),
  changes: [{ kind: 'damageDefense', defense: 'resistance', damageType: 'poison' }],
};

function fangWeapon(): WeaponStats {
  return {
    category: 'martial',
    kind: 'melee',
    damage: { dice: '1W6', type: 'piercing' },
    extraDamage: [{ dice: '1W4', type: 'poison' }],
    ability: null,
    versatileDice: null,
    range: null,
    properties: ['finesse', 'light'],
    propertiesText: ' Finesse, Leicht ',
    mastery: ' ',
  };
}

describe('validCustomItem', () => {
  it('Given ein Name mit Leerraum, When geprüft wird, Then ist er gekürzt', () => {
    expect(validCustomItem(letter).name).toBe('Versiegelter Brief');
  });

  it.each([{ name: ' ' }, { weight: -1 }, { charges: 0 }, { charges: 1.5 }])(
    'Given %o, When geprüft wird, Then ist der Gegenstand ungültig',
    (changes) => {
      expect(() => validCustomItem({ ...letter, ...changes })).toThrow(InvalidInventoryEntryError);
    },
  );

  it('Given eine Waffe mit Leerraum in Eigenschaften und Meisterschaft, When geprüft wird, Then ist beides bereinigt', () => {
    const weapon = validCustomItem(fang).weapon;

    expect([weapon?.propertiesText, weapon?.mastery]).toEqual(['Finesse, Leicht', null]);
  });

  it.each<[string, Partial<CustomItem>]>([
    ['Waffenwerte an einem Trank', { category: 'potion' }],
    ['Bonus +4', { bonus: 4 }],
    ['negativer Preis', { cost: { amount: -5, coin: 'gp' } }],
    [
      'eine RK-Formel als Wirkung',
      { changes: [{ kind: 'armorClassFormula', formula: { base: 13, abilities: [] } } as never] },
    ],
  ])('Given %s, When geprüft wird, Then ist der Gegenstand ungültig', (_, changes) => {
    expect(() => validCustomItem({ ...fang, ...changes })).toThrow(InvalidInventoryEntryError);
  });

  it.each(['W6', '1W', '1d6', '100W6'])(
    'Given der Würfel „%s“, When geprüft wird, Then ist die Waffe ungültig',
    (dice) => {
      const weapon = { ...fangWeapon(), extraDamage: [{ dice, type: 'poison' as const }] };

      expect(() => validCustomItem({ ...fang, weapon })).toThrow(InvalidInventoryEntryError);
    },
  );

  it('Given eine Rüstung mit RK 31, When geprüft wird, Then ist sie ungültig', () => {
    const armor = { type: 'heavy', armorClass: 31, strength: null, stealthDisadvantage: true } as const;

    expect(() => validCustomItem({ ...letter, category: 'armor', armor })).toThrow(InvalidInventoryEntryError);
  });
});
