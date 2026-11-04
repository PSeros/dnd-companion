import { asInventoryEntryId, type Inventory } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { inventoryWithDefaults } from './storedInventory';

describe('inventoryWithDefaults', () => {
  it('Given ein alter eigener Gegenstand ohne Werte und „Neu“-Marke, When er gelesen wird, Then sind die Werte leer ergänzt', () => {
    const stored = {
      coins: { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 },
      entries: [
        {
          id: asInventoryEntryId('e1'),
          item: {
            source: 'custom',
            custom: {
              name: 'Brief',
              category: 'gear',
              rarity: null,
              weight: null,
              attunement: false,
              charges: null,
              container: false,
              description: '',
            },
          },
          baseItem: null,
          quantity: 1,
          containerId: null,
          equipped: false,
          attuned: false,
          favorite: false,
          chargesUsed: 0,
        },
      ],
    } as unknown as Inventory;

    const [entry] = inventoryWithDefaults(stored).entries;

    expect([entry?.received, entry?.item.source === 'custom' && entry.item.custom]).toEqual([
      false,
      {
        name: 'Brief',
        category: 'gear',
        rarity: null,
        weight: null,
        cost: null,
        attunement: false,
        charges: null,
        container: false,
        weapon: null,
        armor: null,
        bonus: null,
        changes: [],
        description: '',
      },
    ]);
  });
});
