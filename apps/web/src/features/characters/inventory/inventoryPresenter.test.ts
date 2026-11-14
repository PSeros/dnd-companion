import type { InventoryEntryView, InventoryView } from '@dnd/application';
import { asInventoryEntryId, type InventoryEntry, NO_COINS } from '@dnd/domain';
import { anItem } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { displayName, inventoryModel, placesFor } from './inventoryPresenter';
import { itemCardModel } from './itemCardPresenter';
import type { ItemUseContext } from './itemPowersPresenter';

const t = (key: string, values?: Record<string, string | number>) =>
  values === undefined ? key : `${key}(${Object.values(values).join(',')})`;

const use: ItemUseContext = { sheet: null, itemSpells: [], itemCreatures: [], effects: [], castingBlocked: false, t };

function aView(id: string, item = anItem({ name: id }), changes: Partial<InventoryEntry> = {}): InventoryEntryView {
  return {
    entry: {
      id: asInventoryEntryId(id),
      item: { source: 'compendium', reference: { id: item.id, name: item.name } },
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
    },
    item,
    attack: null,
  };
}

const backpack = aView(
  'Rucksack',
  anItem({ name: 'Rucksack', weight: 2.5, container: { capacity: 15, weightless: false } }),
);
const torches = aView('Fackel', anItem({ name: 'Fackel', weight: 0.5 }), {
  quantity: 10,
  containerId: asInventoryEntryId('Rucksack'),
});
const ring = aView('Ring', anItem({ name: 'Ring des Schutzes', category: 'ring', rarity: 'rare', attunement: true }));

function anInventory(entries: InventoryEntryView[], changes: Partial<InventoryView> = {}): InventoryView {
  return {
    entries,
    coins: { ...NO_COINS, gp: 87, pp: 2 },
    attuned: 0,
    weight: 0,
    encumbrance: { rule: 'standard', weight: 80.66, capacity: 120, thresholds: null, level: 'none' },
    ...changes,
  };
}

describe('inventoryModel', () => {
  it('Given ein Rucksack mit Fackeln, When das Inventar aufbereitet wird, Then hat der Rucksack eine eigene Gruppe mit Gewicht', () => {
    const model = inventoryModel(anInventory([backpack, torches, ring]), { selectedId: null, t });

    expect(model.groups.map((group) => [group.name, group.meta, group.tiles.map((tile) => tile.name)])).toEqual([
      ['characters.inventory.body', '1 kg', ['Rucksack', 'Ring des Schutzes']],
      ['Rucksack', '5 kg', ['Fackel']],
    ]);
  });

  it('Given Münzen und Traglast, When die Leiste aufbereitet wird, Then PM vor GM und der Balken in Prozent', () => {
    const { toolbar } = inventoryModel(anInventory([]), { selectedId: null, t });

    expect([toolbar.coins, toolbar.load?.weight, toolbar.load?.percent]).toEqual([
      [
        { code: 'PM', value: 2 },
        { code: 'GM', value: 87 },
      ],
      '80,7 kg',
      67.2,
    ]);
  });

  it('Given die SL hat die Traglast abgeschaltet, When aufbereitet wird, Then gibt es weder Balken noch Gewichte', () => {
    const model = inventoryModel(anInventory([backpack, torches], { encumbrance: null }), { selectedId: null, t });

    expect([model.toolbar.load, model.groups[1]?.meta, model.groups[1]?.tiles[0]?.meta]).toEqual([null, '', '']);
  });

  it('Given Fackeln und ein Ring, When die Kacheln entstehen, Then haben nur die Fackeln Knöpfe für die Anzahl', () => {
    const model = inventoryModel(anInventory([backpack, torches, ring]), { selectedId: null, t });

    const stackable = model.groups.flatMap((group) => group.tiles).map((tile) => [tile.name, tile.stackable]);

    expect(stackable).toEqual([
      ['Rucksack', false],
      ['Ring des Schutzes', false],
      ['Fackel', true],
    ]);
  });

  it('Given ein angelegter Ring, ein Rucksack und ein Dolch im Rucksack, When die Kacheln entstehen, Then hat nur der Ring den Angelegt-Schalter', () => {
    const wornRing = { ...ring, entry: { ...ring.entry, equipped: true } };
    const dagger = aView('Dolch', anItem({ name: 'Dolch', category: 'weapon' }), {
      containerId: asInventoryEntryId('Rucksack'),
    });
    const model = inventoryModel(anInventory([backpack, wornRing, dagger]), { selectedId: null, t });

    const equipped = model.groups.flatMap((group) => group.tiles).map((tile) => [tile.name, tile.equipped]);

    expect(equipped).toEqual([
      ['Rucksack', null],
      ['Ring des Schutzes', true],
      ['Dolch', null],
    ]);
  });
});

describe('Kacheln ziehen', () => {
  it('Given ein Rucksack mit Fackeln, When die Kacheln entstehen, Then darf der Rucksack nirgends hin und die Fackeln an den Körper', () => {
    const model = inventoryModel(anInventory([backpack, torches]), { selectedId: null, t });

    const targets = model.groups.flatMap((group) => group.tiles).map((tile) => [tile.name, tile.targets]);

    expect(targets).toEqual([
      ['Rucksack', []],
      ['Fackel', [null]],
    ]);
  });
});

describe('placesFor', () => {
  it('Given ein Rucksack, When er verschoben werden soll, Then nicht in sich selbst', () => {
    const inventory = anInventory([backpack, torches]);
    const model = inventoryModel(inventory, { selectedId: null, t });

    expect(placesFor(backpack.entry, model, inventory).map((place) => place.label)).toEqual([
      'characters.inventory.body',
    ]);
  });
});

describe('itemCardModel', () => {
  it('Given drei eingestimmte Gegenstände, When ein weiterer Ring gezeigt wird, Then ist Einstimmen gesperrt', () => {
    const inventory = anInventory([ring], { attuned: 3 });
    const model = inventoryModel(inventory, { selectedId: 'Ring', t });

    const card = itemCardModel(ring, { model, inventory, characterId: 'c1', use, t });

    expect([card.attunement, card.badges.map((badge) => badge.label)]).toEqual([
      { attuned: false, blocked: true },
      ['items.magicRarity(items.rarities.rare)', 'items.requiresAttunement', '1 kg'],
    ]);
  });

  it('Given ein Dolch im Rucksack, When seine Karte gezeigt wird, Then lässt er sich anlegen', () => {
    const dagger = aView('Dolch', anItem({ name: 'Dolch', category: 'weapon' }), {
      containerId: asInventoryEntryId('Rucksack'),
    });
    const inventory = anInventory([backpack, dagger]);
    const model = inventoryModel(inventory, { selectedId: 'Dolch', t });

    const card = itemCardModel(dagger, { model, inventory, characterId: 'c1', use, t });

    expect(card.equipped).toBe(false);
  });
});

describe('displayName', () => {
  it('Given ein Trank mit der Sorte Feuer, When sein Name gezeigt wird, Then steht die Sorte dahinter', () => {
    const potion = aView('Trank', anItem({ name: 'Trank des Widerstands' }), { variant: 'Feuer' });

    expect(displayName(potion)).toBe('Trank des Widerstands (Feuer)');
  });
});
