import { describe, expect, it } from 'vitest';
import type { Item } from '../compendium/item';
import { type ItemCharges, NO_ITEM_MECHANICS, plainCharges } from '../compendium/itemMechanics';
import { asInventoryEntryId } from '../shared/ids';
import { NO_COINS } from './coins';
import { entryResolver, findEntry, type Inventory, type InventoryEntry } from './inventory';
import { chargeGainOffers, rechargeItems, rechargeRollsFor, startingChargesUsed } from './itemCharges';

function anItem(slug: string, changes: Partial<Item> = {}): Item {
  return {
    id: `2014:${slug}`,
    slug,
    source: 'srd51',
    edition: '2014',
    name: slug,
    category: 'wand',
    rarity: 'rare',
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

const DAWN_ROLLED: ItemCharges = { maximum: 7, recharge: { on: 'dawn', amount: { dice: '1W6+1' } }, start: 'full' };
const AMULET: ItemCharges = { maximum: 20, recharge: null, start: 'empty', gainOnDamage: { divisor: 2 } };

const ITEMS = [
  anItem('zauberstab', { charges: DAWN_ROLLED }),
  anItem('ring', { charges: { maximum: 3, recharge: { on: 'dawn', amount: 'all' }, start: 'full' } }),
  anItem('stab', { charges: { maximum: 10, recharge: { on: 'shortRest', amount: 2 }, start: 'full' } }),
  anItem('stab-des-donners', {
    mechanics: {
      ...NO_ITEM_MECHANICS,
      powers: [
        {
          name: 'Donner',
          effect: { kind: 'actions', actions: [] },
          cost: { kind: 'free' },
          uses: { count: 1, recharge: 'dawn' },
        },
      ],
    },
  }),
  anItem('seelenamulett', { category: 'wondrous', attunement: true, charges: AMULET }),
];
const resolve = entryResolver((id) => ITEMS.find((item) => item.id === id) ?? null, '2014');

function anEntry(slug: string, changes: Partial<InventoryEntry> = {}): InventoryEntry {
  return {
    id: asInventoryEntryId(slug),
    item: { source: 'compendium', reference: { id: `2014:${slug}`, name: slug } },
    baseItem: null,
    quantity: 1,
    containerId: null,
    equipped: true,
    attuned: true,
    favorite: false,
    chargesUsed: 0,
    powersUsed: {},
    variant: null,
    scroll: null,
    received: false,
    ...changes,
  };
}

function inventoryWith(...entries: InventoryEntry[]): Inventory {
  return { entries, coins: NO_COINS };
}

const entry = (inventory: Inventory, slug: string) => findEntry(inventory, asInventoryEntryId(slug));

describe('startingChargesUsed', () => {
  it('Given ein voller Startbestand, Then ist nichts verbraucht', () => {
    expect(startingChargesUsed(plainCharges(7), null)).toBe(0);
  });

  it('Given ein leerer Startbestand, Then ist alles verbraucht', () => {
    expect(startingChargesUsed(AMULET, null)).toBe(20);
  });

  it('Given ein gewürfelter Startbestand und eine eingetippte 5, Then sind 2 von 7 verbraucht', () => {
    expect(startingChargesUsed({ ...DAWN_ROLLED, start: { dice: '1W6+1' } }, 5)).toBe(2);
  });

  it('Given ein gewürfelter Startbestand über der Höchstzahl, Then ist nichts verbraucht', () => {
    expect(startingChargesUsed({ ...DAWN_ROLLED, start: { dice: '1W6+1' } }, 12)).toBe(0);
  });

  it('Given ein gewürfelter Startbestand ohne Wurf, Then ist der Gegenstand voll', () => {
    expect(startingChargesUsed({ ...DAWN_ROLLED, start: { dice: '1W6+1' } }, null)).toBe(0);
  });

  it('Given keine Ladungen, Then ist nichts verbraucht', () => {
    expect(startingChargesUsed(null, 4)).toBe(0);
  });
});

describe('rechargeRollsFor', () => {
  it('Given ein Zauberstab mit 1W6+1 bei Morgengrauen und verbrauchten Ladungen, Then wird bei der langen Rast gewürfelt', () => {
    const inventory = inventoryWith(anEntry('zauberstab', { chargesUsed: 3 }), anEntry('ring', { chargesUsed: 1 }));

    expect(rechargeRollsFor(inventory, 'longRest', resolve)).toEqual([
      { entryId: asInventoryEntryId('zauberstab'), name: 'zauberstab', dice: '1W6+1' },
    ]);
  });

  it('Given ein voller Zauberstab, Then gibt es nichts zu würfeln', () => {
    expect(rechargeRollsFor(inventoryWith(anEntry('zauberstab')), 'longRest', resolve)).toEqual([]);
  });

  it('Given eine kurze Rast, Then lädt Morgengrauen nicht', () => {
    expect(rechargeRollsFor(inventoryWith(anEntry('zauberstab', { chargesUsed: 3 })), 'shortRest', resolve)).toEqual(
      [],
    );
  });
});

describe('rechargeItems', () => {
  it('Given 5 verbrauchte Ladungen und eine eingetippte 4, Then ist nach der langen Rast noch 1 verbraucht', () => {
    const inventory = inventoryWith(anEntry('zauberstab', { chargesUsed: 5 }));

    const next = rechargeItems(
      inventory,
      { rest: 'longRest', rolls: { [asInventoryEntryId('zauberstab')]: 4 } },
      resolve,
    );

    expect(entry(next, 'zauberstab').chargesUsed).toBe(1);
  });

  it('Given ein gewürfeltes Aufladen ohne eingetippten Wurf, Then bleibt der Verbrauch', () => {
    const inventory = inventoryWith(anEntry('zauberstab', { chargesUsed: 5 }));

    const next = rechargeItems(inventory, { rest: 'longRest', rolls: {} }, resolve);

    expect(entry(next, 'zauberstab').chargesUsed).toBe(5);
  });

  it('Given „alle“ bei Morgengrauen, Then ist der Ring nach der langen Rast voll', () => {
    const next = rechargeItems(
      inventoryWith(anEntry('ring', { chargesUsed: 3 })),
      { rest: 'longRest', rolls: {} },
      resolve,
    );

    expect(entry(next, 'ring').chargesUsed).toBe(0);
  });

  it('Given 2 Ladungen je kurzer Rast und 5 verbrauchte, Then sind nach der kurzen Rast noch 3 verbraucht', () => {
    const next = rechargeItems(
      inventoryWith(anEntry('stab', { chargesUsed: 5 })),
      { rest: 'shortRest', rolls: {} },
      resolve,
    );

    expect(entry(next, 'stab').chargesUsed).toBe(3);
  });

  it('Given eine kurze Rast, Then lädt der Ring mit Morgengrauen nicht', () => {
    const next = rechargeItems(
      inventoryWith(anEntry('ring', { chargesUsed: 3 })),
      { rest: 'shortRest', rolls: {} },
      resolve,
    );

    expect(entry(next, 'ring').chargesUsed).toBe(3);
  });

  it('Given eine verbrauchte Eigenschaft mit Vorrat je Morgengrauen, Then ist sie nach der langen Rast wieder da', () => {
    const inventory = inventoryWith(anEntry('stab-des-donners', { powersUsed: { Donner: 1 } }));

    const next = rechargeItems(inventory, { rest: 'longRest', rolls: {} }, resolve);

    expect(entry(next, 'stab-des-donners').powersUsed).toEqual({});
  });

  it('Given das Seelenamulett ohne Aufladung, Then bleibt es nach der langen Rast, wie es ist', () => {
    const inventory = inventoryWith(anEntry('seelenamulett', { chargesUsed: 6 }));

    const next = rechargeItems(inventory, { rest: 'longRest', rolls: {} }, resolve);

    expect(entry(next, 'seelenamulett').chargesUsed).toBe(6);
  });
});

describe('chargeGainOffers', () => {
  it('Given das angelegte, eingestimmte Seelenamulett und 15 Schaden, Then bietet es 7 Ladungen an', () => {
    const inventory = inventoryWith(anEntry('seelenamulett', { chargesUsed: 20 }));

    expect(chargeGainOffers(inventory, 15, resolve)).toEqual([
      { entryId: asInventoryEntryId('seelenamulett'), name: 'seelenamulett', amount: 7, damage: 15, divisor: 2 },
    ]);
  });

  it('Given nur noch 3 Ladungen Platz, Then bietet es 3 an', () => {
    const inventory = inventoryWith(anEntry('seelenamulett', { chargesUsed: 3 }));

    expect(chargeGainOffers(inventory, 15, resolve).map(({ amount }) => amount)).toEqual([3]);
  });

  it('Given ein volles Amulett, Then gibt es kein Angebot', () => {
    expect(chargeGainOffers(inventoryWith(anEntry('seelenamulett')), 15, resolve)).toEqual([]);
  });

  it('Given 1 Schaden, Then gibt es kein Angebot', () => {
    expect(chargeGainOffers(inventoryWith(anEntry('seelenamulett', { chargesUsed: 20 })), 1, resolve)).toEqual([]);
  });

  it('Given ein nicht eingestimmtes Amulett, Then gibt es kein Angebot', () => {
    const inventory = inventoryWith(anEntry('seelenamulett', { chargesUsed: 20, attuned: false }));

    expect(chargeGainOffers(inventory, 15, resolve)).toEqual([]);
  });

  it('Given ein Amulett im Rucksack, Then gibt es kein Angebot', () => {
    const inventory = inventoryWith(anEntry('seelenamulett', { chargesUsed: 20, equipped: false }));

    expect(chargeGainOffers(inventory, 15, resolve)).toEqual([]);
  });
});
