import { describe, expect, it } from 'vitest';
import type { WeaponStats } from '../compendium/item';
import {
  type ItemAction,
  type ItemMechanics,
  type ItemPower,
  type ItemPowerCost,
  type ItemPowerEffect,
  type ItemVariant,
  NO_ITEM_GRANTS,
  NO_ITEM_MECHANICS,
  passiveMechanics,
  plainCharges,
} from '../compendium/itemMechanics';
import type { EffectChange } from '../effects/effectChange';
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

const STRENGTH_19: EffectChange = { kind: 'stat', stat: 'strength', operation: 'set', value: 19 };
const CHARGE: ItemPowerCost = { kind: 'charges', amount: 1 };
const heal: ItemAction = { kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' };
const drink: ItemPower = { name: 'Trinken', effect: { kind: 'actions', actions: [heal] }, cost: { kind: 'consume' } };
const fireballSpell = { kind: 'spell', spell: 'Feuerball', saveDc: 15 } as const;
const fireball: ItemPower = {
  name: 'Feuerball',
  effect: fireballSpell,
  cost: { kind: 'charges', amount: 3, perLevelAbove: 1, maxLevel: 5 },
};
const fireVariant: ItemVariant = {
  name: 'Feuer',
  passive: [{ change: { kind: 'damageDefense', defense: 'resistance', damageType: 'fire' } }],
  powers: [],
};

const soulAmulet: CustomItem = {
  ...letter,
  name: 'Seelenamulett',
  category: 'wondrous',
  rarity: 'rare',
  charges: { maximum: 20, recharge: null, start: 'empty', gainOnDamage: { divisor: 2 } },
  mechanics: withPowers({
    name: 'Freisetzen',
    effect: actionsOf({
      kind: 'temporaryHitPoints',
      targets: { allies: 1, perSlotAbove: 0, self: true },
      amount: 'spentCharges',
    }),
    cost: { kind: 'allCharges' },
    uses: { count: 1, recharge: 'longRest' },
  }),
  description: 'Sammelt Schmerz.',
};

function withPowers(...powers: ItemPower[]): ItemMechanics {
  return { ...NO_ITEM_MECHANICS, powers };
}

function actionsOf(...actions: ItemAction[]): ItemPowerEffect {
  return { kind: 'actions', actions };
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

  it('Given ein Homebrew-Ring mit W20 mindestens 10 auf Wahrnehmung, When geprüft wird, Then ist er gültig', () => {
    const ring = {
      ...letter,
      mechanics: passiveMechanics([
        {
          kind: 'minimumRoll',
          scope: { test: 'abilityCheck', skill: 'perception' },
          value: 10,
          proficientOnly: false,
        },
      ]),
    };

    expect(validCustomItem(ring).mechanics.passive).toHaveLength(1);
  });

  it('Given eine Waffe mit Leerraum in Eigenschaften und Meisterschaft, When geprüft wird, Then ist beides bereinigt', () => {
    const weapon = validCustomItem(fang).weapon;

    expect([weapon?.propertiesText, weapon?.mastery]).toEqual(['Finesse, Leicht', null]);
  });

  it.each<[string, Partial<CustomItem>]>([
    ['Waffenwerte an einem Trank', { category: 'potion' }],
    ['Bonus +4', { bonus: 4 }],
    ['negativer Preis', { cost: { amount: -5, coin: 'gp' } }],
    ['eine Obergrenze ohne Addieren', { mechanics: passiveMechanics([{ ...STRENGTH_19, maximum: 20 }]) }],
    ['kritisch ab 21', { mechanics: passiveMechanics([{ kind: 'criticalRange', minimum: 21 }]) }],
    ['Mithral an einer Waffe', { mechanics: { ...NO_ITEM_MECHANICS, unhinderedArmor: true } }],
    ['eine Eigenschaft, die Ladungen kostet, ohne Ladungen', { mechanics: withPowers({ ...drink, cost: CHARGE }) }],
    ['zwei Eigenschaften mit gleichem Namen', { mechanics: withPowers(drink, drink) }],
    [
      'eine wählbare Ladungszahl von 3 bis 1',
      { mechanics: withPowers({ ...drink, cost: { kind: 'chosenCharges', min: 3, max: 1 } }) },
    ],
    ['ein Zauber mit SG 31', { mechanics: withPowers({ ...fireball, effect: { ...fireballSpell, saveDc: 31 } }) }],
    ['eine einzige Sorte', { mechanics: { ...NO_ITEM_MECHANICS, variants: [fireVariant] } }],
    [
      'eine Waffenübung ohne Namen',
      { mechanics: { ...NO_ITEM_MECHANICS, grants: { ...NO_ITEM_GRANTS, weapons: [' '] } } },
    ],
    [
      'eine Wirkung auf 100 Verbündete',
      {
        mechanics: withPowers({ ...drink, effect: actionsOf({ ...heal, targets: { allies: 100, perSlotAbove: 0 } }) }),
      },
    ],
    [
      'Beschwören ohne Kreatur',
      {
        mechanics: withPowers({
          ...drink,
          effect: actionsOf({ kind: 'summon', creatures: [], count: 1, exclusive: false }),
        }),
      },
    ],
  ])('Given %s, When geprüft wird, Then ist der Gegenstand ungültig', (_, changes) => {
    expect(() => validCustomItem({ ...fang, ...changes })).toThrow(InvalidInventoryEntryError);
  });

  it('Given eine Beschreibung mit 5000 Zeichen wie beim Langbogen 2024, When geprüft wird, Then ist sie gültig', () => {
    const description = 'a'.repeat(5000);

    expect(validCustomItem({ ...letter, description }).description).toBe(description);
  });

  it('Given ein Horn, das 25 Berserker ruft, When geprüft wird, Then ist es gültig', () => {
    const mechanics = withPowers({
      ...drink,
      effect: actionsOf({ kind: 'summon', creatures: ['Berserker'], count: 25, exclusive: false }),
    });

    expect(validCustomItem({ ...letter, mechanics }).mechanics).toEqual(mechanics);
  });

  it('Given das Seelenamulett mit Sammeln bei Schaden und Freisetzen als temporäre TP, When geprüft wird, Then ist es gültig', () => {
    expect(validCustomItem(soulAmulet)).toEqual(soulAmulet);
  });

  it('Given ein Stab mit Zauber je Grad, Schalter, Übungen und Sorten, When geprüft wird, Then ist er gültig', () => {
    const staff: CustomItem = {
      ...letter,
      name: 'Stab der Stürme',
      category: 'staff',
      charges: { maximum: 10, recharge: { on: 'dawn', amount: { dice: '1W6+4' } }, start: 'full' },
      mechanics: {
        passive: [{ change: { kind: 'd20Bonus', scope: { test: 'savingThrow', against: 'spells' }, amount: 1 } }],
        powers: [fireball, { ...drink, name: 'Wind', cost: { kind: 'chosenCharges', min: 1, max: 3 } }],
        toggles: [{ changes: [{ kind: 'weaponDamageDice', dice: '1W6', damageType: 'fire', when: 'thisWeapon' }] }],
        grants: { savingThrows: ['wisdom'], skills: ['arcana'], weapons: ['Kampfstab'] },
        variants: [fireVariant, { ...fireVariant, name: 'Kälte', powers: [{ ...drink, name: 'Frost' }] }],
      },
    };

    expect(validCustomItem(staff)).toEqual(staff);
  });

  it.each<[string, EffectChange]>([
    ['Stärke +2 bis höchstens 20', { kind: 'stat', stat: 'strength', operation: 'add', value: 2, maximum: 20 }],
    ['doppelte Bewegungsrate', { kind: 'stat', stat: 'speed', operation: 'multiply', value: 2 }],
    ['RK 15 + GES', { kind: 'armorClassFormula', formula: { name: 'Robe', base: 15, abilities: ['dexterity'] } }],
    ['+2W6 Gleißend gegen Untote', { kind: 'weaponDamageDice', dice: '2W6', damageType: 'radiant', against: 'undead' }],
    ['+1W6 bei natürlicher 20', { kind: 'weaponDamageDice', dice: '1W6', damageType: null, onNatural20: true }],
    [
      '+14 Hieb bei natürlicher 20',
      { kind: 'weaponDamageDice', dice: '14', damageType: 'slashing', onNatural20: true },
    ],
    ['Vorteil gegen Gift', { kind: 'rollMode', scope: { test: 'savingThrow', against: 'poison' }, mode: 'advantage' }],
    ['Fliegen wie zu Fuß', { kind: 'movement', mode: 'fly', value: 'walking' }],
    ['Dunkelsicht 18 m', { kind: 'sense', sense: 'darkvision', value: 18 }],
    ['Immun gegen Furcht', { kind: 'conditionImmunity', condition: 'frightened' }],
    ['+1W4 auf Rettungswürfe', { kind: 'd20Dice', scope: { test: 'savingThrow' }, dice: '1W4' }],
  ])('Given der passive Wert %s, When geprüft wird, Then ist er gültig', (_, change) => {
    const mechanics = passiveMechanics([change]);

    expect(validCustomItem({ ...letter, mechanics }).mechanics).toEqual(mechanics);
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
