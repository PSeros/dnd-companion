import { describe, expect, it } from 'vitest';
import type { Item } from '../compendium/item';
import { type ItemPower, NO_ITEM_MECHANICS, plainCharges } from '../compendium/itemMechanics';
import { asInventoryEntryId } from '../shared/ids';
import { NO_COINS } from './coins';
import { entryResolver, findEntry, type Inventory, type InventoryEntry } from './inventory';
import {
  ItemPowerError,
  powerCharges,
  powerLevels,
  powerUsage,
  spentChargesOf,
  useItemPower,
  withSpentCharges,
} from './itemPowers';

function anItem(slug: string, changes: Partial<Item> = {}): Item {
  return {
    id: `2014:${slug}`,
    slug,
    source: 'srd51',
    edition: '2014',
    name: slug,
    category: 'staff',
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

const CURE_WOUNDS: ItemPower = {
  name: 'Wunden heilen',
  effect: { kind: 'spell', spell: 'Wunden heilen' },
  cost: { kind: 'charges', amount: 1, perLevelAbove: 1, maxLevel: 4 },
};
const MASS_CURE: ItemPower = {
  name: 'Massen-Wunden heilen',
  effect: { kind: 'spell', spell: 'Massen-Wunden heilen' },
  cost: { kind: 'charges', amount: 5 },
};
const RAM: ItemPower = {
  name: 'Rammen',
  effect: { kind: 'actions', actions: [] },
  cost: { kind: 'chosenCharges', min: 1, max: 3 },
};
const RELEASE: ItemPower = {
  name: 'Freisetzen',
  effect: {
    kind: 'actions',
    actions: [
      { kind: 'temporaryHitPoints', targets: { allies: 1, perSlotAbove: 0, self: true }, amount: 'spentCharges' },
    ],
  },
  cost: { kind: 'allCharges' },
  uses: { count: 1, recharge: 'longRest' },
};
const DRINK: ItemPower = { name: 'Trinken', effect: { kind: 'actions', actions: [] }, cost: { kind: 'consume' } };
const THUNDER: ItemPower = {
  name: 'Donner',
  effect: { kind: 'actions', actions: [] },
  cost: { kind: 'free' },
  uses: { count: 1, recharge: 'dawn' },
};

const ITEMS = [
  anItem('stab-der-heilung', {
    attunement: true,
    charges: plainCharges(10),
    mechanics: { ...NO_ITEM_MECHANICS, powers: [CURE_WOUNDS, MASS_CURE] },
  }),
  anItem('ring-des-widders', { charges: plainCharges(3), mechanics: { ...NO_ITEM_MECHANICS, powers: [RAM] } }),
  anItem('seelenamulett', { charges: plainCharges(20), mechanics: { ...NO_ITEM_MECHANICS, powers: [RELEASE] } }),
  anItem('heiltrank', { category: 'potion', mechanics: { ...NO_ITEM_MECHANICS, powers: [DRINK] } }),
  anItem('stab-des-donners', { mechanics: { ...NO_ITEM_MECHANICS, powers: [THUNDER] } }),
];
const SPELL_LEVELS: Readonly<Record<string, number>> = { 'Wunden heilen': 1, 'Massen-Wunden heilen': 5 };
const context = {
  resolve: entryResolver((id) => ITEMS.find((item) => item.id === id) ?? null, '2014'),
  spellLevel: (spell: string) => SPELL_LEVELS[spell] ?? null,
};

function anEntry(slug: string, changes: Partial<InventoryEntry> = {}): InventoryEntry {
  return {
    id: asInventoryEntryId(slug),
    item: { source: 'compendium', reference: { id: `2014:${slug}`, name: slug } },
    baseItem: null,
    quantity: 1,
    containerId: null,
    equipped: false,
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

describe('powerLevels', () => {
  it('Given 1 Ladung je Grad bis Grad 4 für einen Zauber des 1. Grades, Then Grade 1 bis 4 für 1 bis 4 Ladungen', () => {
    expect(powerLevels(CURE_WOUNDS, 1)).toEqual([
      { level: 1, charges: 1 },
      { level: 2, charges: 2 },
      { level: 3, charges: 3 },
      { level: 4, charges: 4 },
    ]);
  });

  it('Given feste Kosten, Then nur der Grad des Zaubers', () => {
    expect(powerLevels(MASS_CURE, 5)).toEqual([{ level: 5, charges: 5 }]);
  });
});

describe('powerCharges', () => {
  it('Given Wunden heilen auf Grad 3, Then kostet es 3 Ladungen', () => {
    expect(powerCharges(CURE_WOUNDS, { level: 3 }, { baseLevel: 1, remaining: 10 })).toBe(3);
  });

  it('Given Wunden heilen ohne Grad, Then kostet es die Ladungen des Zaubergrads', () => {
    expect(powerCharges(CURE_WOUNDS, {}, { baseLevel: 1, remaining: 10 })).toBe(1);
  });

  it('Given Wunden heilen über dem Höchstgrad, Then wirft es', () => {
    expect(() => powerCharges(CURE_WOUNDS, { level: 5 }, { baseLevel: 1, remaining: 10 })).toThrow(ItemPowerError);
  });

  it('Given 2 gewählte Ladungen beim Rammen, Then kostet es 2', () => {
    expect(powerCharges(RAM, { charges: 2 }, { baseLevel: 0, remaining: 3 })).toBe(2);
  });

  it('Given 4 gewählte Ladungen bei höchstens 3, Then wirft es', () => {
    expect(() => powerCharges(RAM, { charges: 4 }, { baseLevel: 0, remaining: 3 })).toThrow(ItemPowerError);
  });

  it('Given alle Ladungen bei 7 übrigen, Then kostet es 7', () => {
    expect(powerCharges(RELEASE, {}, { baseLevel: 0, remaining: 7 })).toBe(7);
  });

  it('Given alle Ladungen bei 0 übrigen, Then wirft es', () => {
    expect(() => powerCharges(RELEASE, {}, { baseLevel: 0, remaining: 0 })).toThrow(ItemPowerError);
  });

  it('Given mehr Kosten als Ladungen übrig, Then wirft es', () => {
    expect(() => powerCharges(MASS_CURE, {}, { baseLevel: 5, remaining: 4 })).toThrow(ItemPowerError);
  });

  it('Given ein Stück verbrauchen, Then kostet es keine Ladungen', () => {
    expect(powerCharges(DRINK, {}, { baseLevel: 0, remaining: 0 })).toBe(0);
  });
});

describe('useItemPower', () => {
  const staff = inventoryWith(anEntry('stab-der-heilung', { chargesUsed: 2 }));

  it('Given Wunden heilen auf Grad 2, Then sind 2 Ladungen mehr verbraucht', () => {
    const next = useItemPower(
      staff,
      { entryId: asInventoryEntryId('stab-der-heilung'), power: 'Wunden heilen', level: 2 },
      context,
    );

    expect(entry(next, 'stab-der-heilung').chargesUsed).toBe(4);
  });

  it('Given ein nicht eingestimmter Stab, der Einstimmung verlangt, Then wirft es', () => {
    const unattuned = inventoryWith(anEntry('stab-der-heilung', { attuned: false }));

    expect(() =>
      useItemPower(unattuned, { entryId: asInventoryEntryId('stab-der-heilung'), power: 'Wunden heilen' }, context),
    ).toThrow(ItemPowerError);
  });

  it('Given eine Eigenschaft, die der Gegenstand nicht hat, Then wirft es', () => {
    expect(() =>
      useItemPower(staff, { entryId: asInventoryEntryId('stab-der-heilung'), power: 'Feuerball' }, context),
    ).toThrow(ItemPowerError);
  });

  it('Given zwei Heiltränke, Then bleibt nach dem Trinken einer', () => {
    const potions = inventoryWith(anEntry('heiltrank', { quantity: 2 }));

    const next = useItemPower(potions, { entryId: asInventoryEntryId('heiltrank'), power: 'Trinken' }, context);

    expect(entry(next, 'heiltrank').quantity).toBe(1);
  });

  it('Given kein Heiltrank mehr, Then wirft es', () => {
    const empty = inventoryWith(anEntry('heiltrank', { quantity: 0 }));

    expect(() => useItemPower(empty, { entryId: asInventoryEntryId('heiltrank'), power: 'Trinken' }, context)).toThrow(
      ItemPowerError,
    );
  });

  it('Given Donner mit eigenem Vorrat, Then ist eine Anwendung verbraucht', () => {
    const thunder = inventoryWith(anEntry('stab-des-donners'));

    const next = useItemPower(thunder, { entryId: asInventoryEntryId('stab-des-donners'), power: 'Donner' }, context);

    expect(entry(next, 'stab-des-donners').powersUsed).toEqual({ Donner: 1 });
  });

  it('Given Donner schon verbraucht, Then wirft es', () => {
    const used = inventoryWith(anEntry('stab-des-donners', { powersUsed: { Donner: 1 } }));

    expect(() =>
      useItemPower(used, { entryId: asInventoryEntryId('stab-des-donners'), power: 'Donner' }, context),
    ).toThrow(ItemPowerError);
  });

  it('Given das Seelenamulett mit 7 Ladungen, Then sind nach dem Freisetzen alle verbraucht', () => {
    const amulet = inventoryWith(anEntry('seelenamulett', { chargesUsed: 13 }));

    const next = useItemPower(amulet, { entryId: asInventoryEntryId('seelenamulett'), power: 'Freisetzen' }, context);

    expect(entry(next, 'seelenamulett').chargesUsed).toBe(20);
  });
});

describe('spentChargesOf', () => {
  it('Given das Seelenamulett mit 7 Ladungen, Then verbraucht das Freisetzen 7', () => {
    const amulet = inventoryWith(anEntry('seelenamulett', { chargesUsed: 13 }));

    expect(spentChargesOf(amulet, { entryId: asInventoryEntryId('seelenamulett'), power: 'Freisetzen' }, context)).toBe(
      7,
    );
  });

  it('Given Rammen mit 3 gewählten Ladungen, Then verbraucht es 3', () => {
    const ring = inventoryWith(anEntry('ring-des-widders'));

    expect(
      spentChargesOf(ring, { entryId: asInventoryEntryId('ring-des-widders'), power: 'Rammen', charges: 3 }, context),
    ).toBe(3);
  });
});

describe('powerUsage', () => {
  it('Given Wunden heilen auf Grad 2 aus dem Stab, Then trifft es den Stab und kostet 2 Ladungen', () => {
    const staff = inventoryWith(anEntry('stab-der-heilung'));

    const usage = powerUsage(
      staff,
      { entryId: asInventoryEntryId('stab-der-heilung'), power: 'Wunden heilen', level: 2 },
      context,
    );

    expect([usage.item.name, usage.power.name, usage.charges]).toEqual(['stab-der-heilung', 'Wunden heilen', 2]);
  });
});

describe('withSpentCharges', () => {
  it('Given temporäre TP in Höhe der verbrauchten Ladungen und 7 verbrauchte, Then sind es 7 temporäre TP', () => {
    expect(withSpentCharges(RELEASE.effect.kind === 'actions' ? RELEASE.effect.actions : [], 7)).toEqual([
      {
        kind: 'temporaryHitPoints',
        targets: { allies: 1, perSlotAbove: 0, self: true },
        amount: { perLevel: 0, ability: null, base: 7 },
      },
    ]);
  });

  it('Given Heilung in Höhe der verbrauchten Ladungen und 3 verbrauchte, Then heilt sie 3', () => {
    const targets = { allies: 1, perSlotAbove: 0 };

    expect(withSpentCharges([{ kind: 'heal', targets, amount: 'spentCharges' }], 3)).toEqual([
      { kind: 'heal', targets, amount: 3 },
    ]);
  });
});
