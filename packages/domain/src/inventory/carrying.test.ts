import { describe, expect, it } from 'vitest';
import type { Item } from '../compendium/item';
import { NO_ITEM_MECHANICS } from '../compendium/itemMechanics';
import { asInventoryEntryId } from '../shared/ids';
import { carriedWeight, encumbranceFeature, encumbranceOf } from './carrying';
import { NO_COINS } from './coins';
import { entryResolver, type Inventory, type InventoryEntry } from './inventory';

function anItem(slug: string, changes: Partial<Item> = {}): Item {
  return {
    id: `2014:${slug}`,
    slug,
    source: 'srd51',
    edition: '2014',
    name: slug,
    category: 'gear',
    rarity: null,
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: null,
    weight: null,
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

const ITEMS = [
  anItem('rucksack', { weight: 2.5, container: { capacity: 15, weightless: false } }),
  anItem('beutel', { weight: 7.5, container: { capacity: 250, weightless: true } }),
  anItem('fackel', { weight: 0.5 }),
  anItem('kettenpanzer', { weight: 27.5 }),
];
const resolve = entryResolver((id) => ITEMS.find((item) => item.id === id) ?? null, '2014');

function anEntry(id: string, slug: string, changes: Partial<InventoryEntry> = {}): InventoryEntry {
  return {
    id: asInventoryEntryId(id),
    item: { source: 'compendium', reference: { id: `2014:${slug}`, name: slug } },
    baseItem: null,
    quantity: 1,
    containerId: null,
    equipped: false,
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

describe('carriedWeight', () => {
  it('Given Rüstung, ein Rucksack mit Fackeln, ein Nimmervoller Beutel und Münzen, When gewogen wird, Then zählt der Beutelinhalt nicht', () => {
    const inventory: Inventory = {
      coins: { ...NO_COINS, gp: 100 },
      entries: [
        anEntry('a', 'kettenpanzer'),
        anEntry('b', 'rucksack'),
        anEntry('c', 'fackel', { quantity: 10, containerId: asInventoryEntryId('b') }),
        anEntry('d', 'beutel'),
        anEntry('e', 'kettenpanzer', { containerId: asInventoryEntryId('d') }),
      ],
    };

    expect(carriedWeight(inventory, resolve)).toBeCloseTo(43.5);
  });
});

describe('encumbranceOf', () => {
  it('Given Stärke 16 und die Standardregel, When 130 kg getragen werden, Then ist die Traglast von 120 kg überschritten', () => {
    const result = encumbranceOf({ rule: 'standard', weight: 130, strength: 16, size: 'medium' });

    expect(result).toEqual({ rule: 'standard', weight: 130, capacity: 120, thresholds: null, level: 'overCapacity' });
  });

  it.each([
    [40, 'none'],
    [79, 'encumbered'],
    [81, 'heavilyEncumbered'],
  ] as const)(
    'Given Stärke 16 und die Variante, When %d kg getragen werden, Then ist die Stufe %s',
    (weight, level) => {
      expect(encumbranceOf({ rule: 'variant', weight, strength: 16, size: 'medium' })?.level).toBe(level);
    },
  );

  it('Given ein großer Charakter, When die Traglast berechnet wird, Then verdoppelt sie sich', () => {
    expect(encumbranceOf({ rule: 'standard', weight: 0, strength: 10, size: 'large' })?.capacity).toBe(150);
  });

  it('Given die SL hat die Traglast abgeschaltet, When gerechnet wird, Then gibt es keine', () => {
    expect(encumbranceOf({ rule: 'off', weight: 500, strength: 3, size: 'tiny' })).toBeNull();
  });
});

describe('encumbranceFeature', () => {
  it('Given belastet, When der Bogen angepasst wird, Then sinkt die Bewegungsrate um 3 m', () => {
    const encumbrance = encumbranceOf({ rule: 'variant', weight: 79, strength: 16, size: 'medium' });

    expect(encumbranceFeature(encumbrance)).toEqual({
      name: 'Belastet',
      changes: [{ kind: 'stat', stat: 'speed', operation: 'add', value: -3 }],
    });
  });

  it('Given stark belastet, When der Bogen angepasst wird, Then gibt es −6 m und Nachteil auf Stärkewürfe', () => {
    const encumbrance = encumbranceOf({ rule: 'variant', weight: 81, strength: 16, size: 'medium' });

    const changes = encumbranceFeature(encumbrance)?.changes ?? [];

    expect(changes).toHaveLength(10);
    expect(changes).toContainEqual({
      kind: 'rollMode',
      scope: { test: 'savingThrow', ability: 'strength' },
      mode: 'disadvantage',
    });
  });

  it('Given die Standardregel, When überladen, Then ändert sich am Bogen nichts', () => {
    expect(
      encumbranceFeature(encumbranceOf({ rule: 'standard', weight: 999, strength: 8, size: 'medium' })),
    ).toBeNull();
  });
});
