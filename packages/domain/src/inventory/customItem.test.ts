import { describe, expect, it } from 'vitest';
import type { WeaponStats } from '../compendium/item';
import { NO_ITEM_MECHANICS, passiveMechanics, plainCharges } from '../compendium/itemMechanics';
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
  mechanics: NO_ITEM_MECHANICS,
  description: 'An Hauptmann Grimsdottir.',
};

const fang: CustomItem = {
  ...letter,
  name: 'Giftzahn',
  category: 'weapon',
  rarity: 'rare',
  bonus: 1,
  weapon: fangWeapon(),
  mechanics: passiveMechanics([{ kind: 'damageDefense', defense: 'resistance', damageType: 'poison' }]),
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

  it.each<Partial<CustomItem>>([
    { name: ' ' },
    { weight: -1 },
    { charges: plainCharges(0) },
    { charges: plainCharges(1.5) },
    { charges: { ...plainCharges(7), recharge: { on: 'dawn', amount: { dice: '1d6' } } } },
    { charges: { ...plainCharges(7), start: { dice: 'viele' } } },
  ])('Given %o, When geprüft wird, Then ist der Gegenstand ungültig', (changes) => {
    expect(() => validCustomItem({ ...letter, ...changes })).toThrow(InvalidInventoryEntryError);
  });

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
      { mechanics: passiveMechanics([{ kind: 'armorClassFormula', formula: { base: 13, abilities: [] } } as never]) },
    ],
    [
      'eine Eigenschaft zum Benutzen',
      {
        mechanics: {
          ...NO_ITEM_MECHANICS,
          powers: [{ name: 'Trinken', effect: { kind: 'actions', actions: [] }, cost: { kind: 'consume' } }],
        },
      },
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

  it('Given Ladungen mit 1W6+4 bei Morgengrauen und gewürfeltem Startbestand, When geprüft wird, Then sind sie gültig', () => {
    const charges = {
      maximum: 10,
      recharge: { on: 'dawn', amount: { dice: '1W6+4' } },
      start: { dice: '1W6+4' },
    } as const;

    expect(validCustomItem({ ...letter, charges }).charges).toEqual(charges);
  });

  it('Given ein passiver Wert nur ohne Rüstung, When geprüft wird, Then ist er gültig', () => {
    const mechanics = {
      ...NO_ITEM_MECHANICS,
      passive: [{ change: { kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 }, when: 'noArmor' }],
    } as const;

    expect(validCustomItem({ ...letter, mechanics }).mechanics).toEqual(mechanics);
  });

  it('Given eine Rüstung mit RK 31, When geprüft wird, Then ist sie ungültig', () => {
    const armor = { type: 'heavy', armorClass: 31, strength: null, stealthDisadvantage: true } as const;

    expect(() => validCustomItem({ ...letter, category: 'armor', armor })).toThrow(InvalidInventoryEntryError);
  });
});
