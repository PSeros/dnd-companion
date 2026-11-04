import { describe, expect, it } from 'vitest';
import { NO_ARMOR } from '../armor/wornArmor';
import type { ArmorStats, Item } from '../compendium/item';
import { asInventoryEntryId } from '../shared/ids';
import { NO_COINS } from './coins';
import { equipmentOf } from './equipment';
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
    changes: [],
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
  anItem('kettenpanzer', { armor: armor({ type: 'heavy', armorClass: 16, stealthDisadvantage: true }) }),
  anItem('kettenhemd', { armor: armor({ type: 'medium', armorClass: 13 }) }),
  anItem('schild', { armor: armor({ type: 'shield', armorClass: 2 }) }),
  anItem('schild-plus-1', { armor: armor({ type: 'shield', armorClass: 2 }), bonus: 1, rarity: 'uncommon' }),
  anItem('ring-des-schutzes', {
    category: 'ring',
    rarity: 'rare',
    attunement: true,
    changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 }],
  }),
  anItem('rustung-plus-1', { rarity: 'rare', bonus: 1 }),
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

    expect(equipmentOf(inventory, resolve)).toEqual({ armorClassFormulas: [], armor: NO_ARMOR, features: [] });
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
});
