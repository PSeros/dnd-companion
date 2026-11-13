import { describe, expect, it } from 'vitest';
import { NO_ARMOR } from '../armor/wornArmor';
import type { ArmorStats, Item } from '../compendium/item';
import { NO_ITEM_MECHANICS, passiveMechanics } from '../compendium/itemMechanics';
import { asInventoryEntryId } from '../shared/ids';
import { NO_COINS } from './coins';
import { equipmentOf, isEquippable, withEquipment } from './equipment';
import { entryResolver, type Inventory, type InventoryEntry } from './inventory';

function anItem(slug: string, changes: Partial<Item> = {}): Item {
  return {
    id: `2014:${slug}`,
    slug,
    source: 'srd51',
    edition: '2014',
    name: slug,
    category: 'armor',
    rarity: null,
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: null,
    weight: 1,
    bundle: 1,
    weapon: null,
    armor: null,
    bonus: null,
    container: null,
    contents: [],
    charges: null,
    mechanics: NO_ITEM_MECHANICS,
    description: '',
    ...changes,
  };
}

const armor = (stats: Partial<ArmorStats> & Pick<ArmorStats, 'type' | 'armorClass'>): ArmorStats => ({
  strength: null,
  stealthDisadvantage: false,
  ...stats,
});

const ITEMS = [
  anItem('kettenpanzer', {
    armor: armor({ type: 'heavy', armorClass: 16, strength: 13, stealthDisadvantage: true }),
  }),
  anItem('kettenhemd', { armor: armor({ type: 'medium', armorClass: 13 }) }),
  anItem('schild', { armor: armor({ type: 'shield', armorClass: 2 }) }),
  anItem('schild-plus-1', { armor: armor({ type: 'shield', armorClass: 2 }), bonus: 1, rarity: 'uncommon' }),
  anItem('ring-des-schutzes', {
    category: 'ring',
    rarity: 'rare',
    attunement: true,
    mechanics: passiveMechanics([{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 }]),
  }),
  anItem('armschienen-der-verteidigung', {
    category: 'wondrous',
    rarity: 'rare',
    mechanics: {
      ...NO_ITEM_MECHANICS,
      passive: [{ change: { kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 }, when: 'noArmorNoShield' }],
    },
  }),
  anItem('armschienen-des-bogenschuetzen', {
    category: 'wondrous',
    rarity: 'uncommon',
    mechanics: {
      ...NO_ITEM_MECHANICS,
      passive: [{ change: { kind: 'weaponBonus', attack: 0, damage: 2, when: 'bow' } }],
      grants: { savingThrows: ['dexterity'], skills: ['perception'], weapons: ['Langbogen, Kurzbogen'] },
    },
  }),
  anItem('flammenzunge', {
    category: 'weapon',
    rarity: 'rare',
    mechanics: passiveMechanics([{ kind: 'weaponDamageDice', dice: '2W6', damageType: 'fire', when: 'thisWeapon' }]),
  }),
  anItem('lupe', {
    category: 'gear',
    mechanics: passiveMechanics([
      {
        kind: 'rollMode',
        scope: { test: 'abilityCheck', skill: 'investigation', against: 'examining' },
        mode: 'advantage',
      },
    ]),
  }),
  anItem('fackel', { category: 'gear' }),
  anItem('rustung-plus-1', { rarity: 'rare', bonus: 1 }),
  anItem('mithralruestung', { rarity: 'uncommon', mechanics: { ...NO_ITEM_MECHANICS, unhinderedArmor: true } }),
];
const resolve = entryResolver((id) => ITEMS.find((item) => item.id === id) ?? null, '2014');

function anEntry(id: string, slug: string, changes: Partial<InventoryEntry> = {}): InventoryEntry {
  return {
    id: asInventoryEntryId(id),
    item: { source: 'compendium', reference: { id: `2014:${slug}`, name: slug } },
    baseItem: null,
    quantity: 1,
    containerId: null,
    equipped: true,
    attuned: false,
    favorite: false,
    chargesUsed: 0,
    powersUsed: {},
    variant: null,
    scroll: null,
    received: false,
    ...changes,
  };
}

const inventoryOf = (...entries: InventoryEntry[]): Inventory => ({ entries, coins: NO_COINS });

describe('equipmentOf', () => {
  it('Given ein Kettenpanzer am Körper, When die Ausrüstung gelesen wird, Then gibt er RK 16 ohne Geschicklichkeit und Nachteil beim Schleichen', () => {
    const result = equipmentOf(inventoryOf(anEntry('a', 'kettenpanzer')), resolve);

    expect(result).toEqual({
      armorClassFormulas: [{ name: 'kettenpanzer', base: 16, abilities: [] }],
      armor: { body: 'heavy', shield: false },
      features: [
        {
          name: 'kettenpanzer',
          changes: [{ kind: 'rollMode', scope: { test: 'abilityCheck', skill: 'stealth' }, mode: 'disadvantage' }],
        },
      ],
      proficiencies: { savingThrows: [], skills: [], weapons: [] },
    });
  });

  it('Given ein Kettenhemd, When die Ausrüstung gelesen wird, Then zählt Geschicklichkeit höchstens mit +2', () => {
    const result = equipmentOf(inventoryOf(anEntry('a', 'kettenhemd')), resolve);

    expect(result.armorClassFormulas).toEqual([
      { name: 'kettenhemd', base: 13, abilities: ['dexterity'], abilityBonusCap: 2 },
    ]);
  });

  it('Given zwei Schilde am Körper, When die Ausrüstung gelesen wird, Then zählt nur der bessere', () => {
    const result = equipmentOf(inventoryOf(anEntry('a', 'schild'), anEntry('b', 'schild-plus-1')), resolve);

    expect(result.features).toEqual([
      { name: 'schild-plus-1', changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 3 }] },
    ]);
  });

  it('Given ein Kettenpanzer am Körper, der nicht angelegt ist, When die Ausrüstung gelesen wird, Then zählt er nicht', () => {
    const inventory = inventoryOf(anEntry('a', 'kettenpanzer', { equipped: false }));

    expect(equipmentOf(inventory, resolve)).toEqual({
      armorClassFormulas: [],
      armor: NO_ARMOR,
      features: [],
      proficiencies: { savingThrows: [], skills: [], weapons: [] },
    });
  });

  it('Given ein Ring des Schutzes, When er nicht eingestimmt ist, Then wirkt er nicht', () => {
    const result = equipmentOf(inventoryOf(anEntry('a', 'ring-des-schutzes')), resolve);

    expect(result.features).toEqual([]);
  });

  it('Given ein eingestimmter Ring des Schutzes, When die Ausrüstung gelesen wird, Then gibt er +1 RK', () => {
    const result = equipmentOf(inventoryOf(anEntry('a', 'ring-des-schutzes', { attuned: true })), resolve);

    expect(result.features).toEqual([
      { name: 'ring-des-schutzes', changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 }] },
    ]);
  });

  it('Given eine Rüstung +1 auf einem Kettenhemd, When die Ausrüstung gelesen wird, Then gibt sie RK 14 + GES', () => {
    const entry = anEntry('a', 'rustung-plus-1', { baseItem: { id: '2014:kettenhemd', name: 'Kettenhemd' } });

    const result = equipmentOf(inventoryOf(entry), resolve);

    expect(result.armorClassFormulas).toEqual([
      { name: 'rustung-plus-1', base: 14, abilities: ['dexterity'], abilityBonusCap: 2 },
    ]);
  });

  it('Given eine Mithralrüstung auf einem Kettenpanzer, Then schleicht man ohne Nachteil und ohne Stärkevoraussetzung', () => {
    const entry = anEntry('a', 'mithralruestung', { baseItem: { id: '2014:kettenpanzer', name: 'Kettenpanzer' } });

    expect(resolve(entry)?.armor).toEqual({
      type: 'heavy',
      armorClass: 16,
      strength: null,
      stealthDisadvantage: false,
    });
  });

  it('Given Armschienen der Verteidigung, Then gilt ihr RK-Bonus nur ohne Rüstung und Schild', () => {
    const result = equipmentOf(inventoryOf(anEntry('a', 'armschienen-der-verteidigung')), resolve);

    expect(result.features).toEqual([
      {
        name: 'armschienen-der-verteidigung',
        changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 2 }],
        when: 'noArmorNoShield',
      },
    ]);
  });

  it('Given Armschienen des Bogenschützen, Then gewähren sie Übungen mit Rettungswurf, Fertigkeit und Bögen', () => {
    const result = equipmentOf(inventoryOf(anEntry('a', 'armschienen-des-bogenschuetzen')), resolve);

    expect(result.proficiencies).toEqual({
      savingThrows: ['dexterity'],
      skills: ['perception'],
      weapons: ['Langbogen, Kurzbogen'],
    });
  });

  it('Given Armschienen des Bogenschützen im Rucksack, Then gewähren sie nichts', () => {
    const inventory = inventoryOf(anEntry('a', 'armschienen-des-bogenschuetzen', { equipped: false }));

    expect(equipmentOf(inventory, resolve).proficiencies).toEqual({ savingThrows: [], skills: [], weapons: [] });
  });

  it('Given eine Flammenzunge mit Feuer nur für sich, Then kommt ihr Feuer nicht auf den Bogen', () => {
    expect(equipmentOf(inventoryOf(anEntry('a', 'flammenzunge')), resolve).features).toEqual([]);
  });
});

describe('isEquippable', () => {
  it('Given eine Lupe mit passivem Hinweis, Then lässt sie sich anlegen', () => {
    expect(isEquippable(ITEMS.find((item) => item.slug === 'lupe') as Item)).toBe(true);
  });

  it('Given eine Fackel ohne Werte, Then nicht', () => {
    expect(isEquippable(ITEMS.find((item) => item.slug === 'fackel') as Item)).toBe(false);
  });
});

describe('withEquipment', () => {
  const input = {
    abilityScores: { strength: 10, dexterity: 10, constitution: 10, intelligence: 10, wisdom: 10, charisma: 10 },
    classes: [],
    savingThrowProficiencies: ['dexterity', 'intelligence'],
    skillProficiencies: { perception: 'expertise', stealth: 'half' },
    baseSpeed: 9,
    hitPointBase: 8,
    armorClassFormulas: [],
    armor: NO_ARMOR,
    features: [],
    weaponEffects: [],
    resources: [],
    overrides: {},
  } as const;
  const equipment = {
    armorClassFormulas: [],
    armor: NO_ARMOR,
    features: [],
    proficiencies: { savingThrows: ['dexterity', 'wisdom'], skills: ['perception', 'stealth'], weapons: [] },
  } as const;

  it('Given gewährte Rettungswürfe, Then kommen sie einmal zu den eigenen dazu', () => {
    expect(withEquipment(input, equipment).savingThrowProficiencies).toEqual(['dexterity', 'intelligence', 'wisdom']);
  });

  it('Given gewährte Fertigkeiten, Then hebt die Übung halbe an und lässt Expertise', () => {
    expect(withEquipment(input, equipment).skillProficiencies).toEqual({
      perception: 'expertise',
      stealth: 'proficient',
    });
  });
});
