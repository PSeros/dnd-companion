import { asInventoryEntryId, type Inventory, NO_ITEM_MECHANICS } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { customItemWithDefaults, inventoryWithDefaults } from './storedInventory';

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

    expect([
      entry?.received,
      entry?.powersUsed,
      entry?.variant,
      entry?.scroll,
      entry?.item.source === 'custom' && entry.item.custom,
    ]).toEqual([
      false,
      {},
      null,
      null,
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
        mechanics: NO_ITEM_MECHANICS,
        description: '',
      },
    ]);
  });

  it('Given ein eigener Gegenstand mit passiven Werten und 3 Ladungen von früher, When er gelesen wird, Then sind es passive Werte und feste Ladungen', () => {
    const custom = {
      name: 'Ring',
      category: 'ring',
      rarity: 'rare',
      weight: null,
      attunement: true,
      charges: 3,
      container: false,
      changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 }],
      description: '',
    } as const;

    const item = customItemWithDefaults(custom);

    expect([item.charges, item.mechanics.passive]).toEqual([
      { maximum: 3, recharge: null, start: 'full' },
      [{ change: { kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 } }],
    ]);
  });
});
