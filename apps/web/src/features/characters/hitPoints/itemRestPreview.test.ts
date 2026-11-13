import type { InventoryView } from '@dnd/application';
import { asInventoryEntryId, type InventoryEntry, type Item, NO_COINS, NO_ITEM_MECHANICS } from '@dnd/domain';
import { anItem } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { itemRestAfter, itemRestRows } from './itemRestPreview';

function anEntry(id: string, changes: Partial<InventoryEntry> = {}): InventoryEntry {
  return {
    id: asInventoryEntryId(id),
    item: { source: 'compendium', reference: { id: `2014:${id}`, name: id } },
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

function rowsFor(pairs: readonly (readonly [InventoryEntry, Item])[], rest: 'shortRest' | 'longRest') {
  const view: InventoryView = {
    entries: pairs.map(([entry, item]) => ({ entry, item, attack: null })),
    coins: NO_COINS,
    attuned: 0,
    weight: 0,
    encumbrance: null,
  };
  return itemRestRows({ entries: pairs.map(([entry]) => entry), coins: NO_COINS }, view, rest);
}

const STAFF = anItem({
  name: 'Stab der Heilung',
  charges: { maximum: 10, recharge: { on: 'dawn', amount: { dice: '1W6+4' } }, start: 'full' },
});

const CLOAK = anItem({
  name: 'Umhang',
  mechanics: {
    ...NO_ITEM_MECHANICS,
    powers: [
      {
        name: 'Fliegen',
        effect: { kind: 'actions', actions: [] },
        cost: { kind: 'free' },
        uses: { count: 1, recharge: 'dawn' },
      },
    ],
  },
});

describe('itemRestRows', () => {
  it('Given ein Stab mit 3 Ladungen, When die lange Rast gezeigt wird, Then fragt sie den Wurf 1W6+4 ab', () => {
    const rows = rowsFor([[anEntry('stab', { chargesUsed: 7 }), STAFF]], 'longRest');

    expect(rows).toEqual([
      { id: 'stab', entryId: 'stab', label: 'Stab der Heilung', before: 3, after: 3, maximum: 10, dice: '1W6+4' },
    ]);
  });

  it('Given ein benutzter Umhang, When die lange Rast gezeigt wird, Then kommt seine Eigenschaft zurück', () => {
    const rows = rowsFor([[anEntry('umhang', { powersUsed: { Fliegen: 1 } }), CLOAK]], 'longRest');

    expect(rows.map(({ label, before, after }) => [label, before, after])).toEqual([['Umhang · Fliegen', 0, 1]]);
  });

  it('Given ein benutzter Umhang, When die kurze Rast gezeigt wird, Then lädt nichts auf', () => {
    const rows = rowsFor([[anEntry('umhang', { powersUsed: { Fliegen: 1 } }), CLOAK]], 'shortRest');

    expect(rows).toEqual([]);
  });
});

describe('itemRestAfter', () => {
  it('Given 3 von 10 Ladungen, When 9 gewürfelt werden, Then ist der Stab voll', () => {
    const after = itemRestAfter(
      { id: 'stab', entryId: 'stab', label: 'Stab', before: 3, after: 3, maximum: 10, dice: '1W6+4' },
      9,
    );

    expect(after).toBe(10);
  });
});
