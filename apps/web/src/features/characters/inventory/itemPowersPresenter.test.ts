import { type ItemSpellView, monsterSummary } from '@dnd/application';
import {
  ABILITIES,
  type Ability,
  type AbilityValue,
  asInventoryEntryId,
  type InventoryEntry,
  type Item,
  type ItemPower,
  NO_ITEM_MECHANICS,
  plainCharges,
} from '@dnd/domain';
import { anItem, aMonster, aSpell } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { itemUseOf } from '../spells/castOptions';
import { itemChargesOf, itemPowersOf, itemTogglesOf, type ItemUseContext } from './itemPowersPresenter';

const t = (key: string, values?: Record<string, string | number>) =>
  values === undefined ? key : `${key}(${Object.values(values).join(',')})`;

const AVERAGE = { score: 10, modifier: 0 };
const SHEET: ItemUseContext['sheet'] = {
  level: 5,
  abilities: Object.fromEntries(ABILITIES.map((ability) => [ability, AVERAGE])) as Record<Ability, AbilityValue>,
  spellcasting: [],
  spellHealing: { bonuses: [], maximized: false },
};

const CURE_WOUNDS: ItemSpellView = {
  name: 'Wunden heilen',
  spell: aSpell({
    name: 'Wunden heilen',
    mechanics: {
      ...aSpell({ name: 'x' }).mechanics,
      actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' }],
    },
  }),
  summons: [],
};

function context(changes: Partial<ItemUseContext> = {}): ItemUseContext {
  return {
    sheet: SHEET,
    itemSpells: [CURE_WOUNDS],
    itemCreatures: [],
    effects: [],
    castingBlocked: false,
    t,
    ...changes,
  };
}

function anEntry(changes: Partial<InventoryEntry> = {}): InventoryEntry {
  return {
    id: asInventoryEntryId('e1'),
    item: { source: 'compendium', reference: { id: '2014:x', name: 'X' } },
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

function itemWith(powers: readonly ItemPower[], changes: Partial<Item> = {}): Item {
  return anItem({ name: 'Stab', charges: plainCharges(10), mechanics: { ...NO_ITEM_MECHANICS, powers }, ...changes });
}

const HEALING: ItemPower = {
  name: 'Wunden heilen',
  effect: { kind: 'spell', spell: 'Wunden heilen' },
  cost: { kind: 'charges', amount: 1, perLevelAbove: 1, maxLevel: 4 },
};

const AMULET = itemWith(
  [
    {
      name: 'Freisetzen',
      effect: {
        kind: 'actions',
        actions: [
          { kind: 'temporaryHitPoints', targets: { allies: 1, perSlotAbove: 0, self: true }, amount: 'spentCharges' },
        ],
      },
      cost: { kind: 'allCharges' },
      uses: { count: 1, recharge: 'longRest' },
    },
  ],
  { charges: plainCharges(20) },
);

function powerOf(item: Item, entry = anEntry(), changes: Partial<ItemUseContext> = {}) {
  const [power] = itemPowersOf({ entry, item, name: item.name }, context(changes));
  if (power === undefined) {
    throw new Error('keine Eigenschaft');
  }
  return power;
}

describe('itemPowersOf', () => {
  it('Given ein Stab mit 2 Ladungen, When Wunden heilen je Grad kostet, Then sind nur die Grade bis 2 wählbar', () => {
    const power = powerOf(itemWith([HEALING]), anEntry({ chargesUsed: 8 }));

    expect(power.entry.options.map((option) => [option.slotLevel, option.charges])).toEqual([
      [1, { cost: 1, enough: true }],
      [2, { cost: 2, enough: true }],
      [3, { cost: 3, enough: false }],
      [4, { cost: 4, enough: false }],
    ]);
  });

  it('Given Wunden heilen aus einem Stab, When die Zeile gezeigt wird, Then nennt sie die Kosten je Grad', () => {
    const power = powerOf(itemWith([HEALING]));

    expect([power.label, power.details, power.trigger]).toEqual([
      'Wunden heilen',
      ['characters.inventory.cost.perLevel(4)'],
      'characters.spells.cast',
    ]);
  });

  it('Given ein Ring mit wählbarer Ladungszahl, When er benutzt wird, Then wählt der Dialog 1 bis 3 Ladungen', () => {
    const ring = itemWith([
      { name: 'Widderkopf', effect: { kind: 'actions', actions: [] }, cost: { kind: 'chosenCharges', min: 1, max: 3 } },
    ]);

    const power = powerOf(ring);

    expect([power.entry.options.map((option) => option.charges?.cost), power.dialog?.targets]).toEqual([
      [1, 2, 3],
      null,
    ]);
  });

  it('Given ein Ring und 2 gewählte Ladungen, When benutzt wird, Then gehen die Ladungen mit', () => {
    const change = itemUseOf(
      { kind: 'item', entryId: 'e1', power: 'Widderkopf', chooseCharges: true },
      { poolId: null, label: '2', remaining: null, slotLevel: null, charges: { cost: 2, enough: true } },
    );

    expect(change).toEqual({ kind: 'useItem', entryId: 'e1', power: 'Widderkopf', charges: 2 });
  });

  it('Given kein Heiltrank mehr, When die Eigenschaft gezeigt wird, Then ist Trinken gesperrt', () => {
    const potion = itemWith(
      [
        {
          name: 'Trinken',
          effect: {
            kind: 'actions',
            actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' }],
          },
          cost: { kind: 'consume' },
        },
      ],
      { charges: null },
    );

    const power = powerOf(potion, anEntry({ quantity: 0 }));

    expect([power.trigger, power.blocked]).toEqual(['Trinken', 'characters.inventory.blocked.usedUp']);
  });

  it('Given ein Stab mit Einstimmung, When er nicht eingestimmt ist, Then ist Wirken gesperrt', () => {
    const power = powerOf(itemWith([HEALING], { attunement: true }));

    expect(power.blocked).toBe('characters.inventory.blocked.attune');
  });

  it('Given ein Amulett mit 12 Punkten, When alle als temporäre TP frei werden, Then nennt die Zeile 12 temporäre TP', () => {
    const power = powerOf(AMULET, anEntry({ chargesUsed: 8 }));

    expect([power.label, power.trigger]).toEqual(['characters.spells.temporaryHitPoints(12)', 'Freisetzen']);
  });

  it('Given ein Amulett, When es seit der langen Rast schon freigesetzt hat, Then ist sein Vorrat leer', () => {
    const power = powerOf(AMULET, anEntry({ chargesUsed: 8, powersUsed: { Freisetzen: 1 } }));

    expect([power.uses, power.blocked]).toEqual([
      { remaining: 0, maximum: 1, recharge: 'homebrew.mechanics.recharge.longRest' },
      'characters.inventory.blocked.usedUp',
    ]);
  });
});

describe('itemPowersOf mit Beschwörung', () => {
  const horn = itemWith(
    [
      {
        name: 'Blasen',
        effect: {
          kind: 'actions',
          actions: [{ kind: 'summon', creatures: ['Berserker'], count: 2, exclusive: true }],
        },
        cost: { kind: 'free' },
      },
    ],
    { charges: null },
  );
  const creatures = [aMonster({ name: 'Berserker' }), aMonster({ name: 'Ritter' })].map(monsterSummary);

  it('Given ein Horn, das Berserker ruft, When es benutzt wird, Then bietet der Dialog nur den Berserker an', () => {
    const power = powerOf(horn, anEntry(), { itemCreatures: creatures });

    expect(power.dialog?.summon?.creatures.map(({ name }) => name)).toEqual(['Berserker']);
  });
});

describe('itemChargesOf', () => {
  it('Given ein Stab, der im Morgengrauen 1W6+4 lädt, When die Ladungen gezeigt werden, Then steht die Regel daneben', () => {
    const staff = itemWith([], {
      charges: { maximum: 10, recharge: { on: 'dawn', amount: { dice: '1W6+4' } }, start: 'full' },
    });

    expect(itemChargesOf(anEntry({ chargesUsed: 3 }), staff, t)).toEqual({
      remaining: 7,
      maximum: 10,
      recharge: '1W6+4 · homebrew.mechanics.recharge.dawn',
      gainEntered: false,
    });
  });
});

describe('itemTogglesOf', () => {
  it('Given eine Flammenzunge im Rucksack, When ihr Schalter aus ist, Then lässt er sich nicht einschalten', () => {
    const sword = anItem({
      name: 'Flammenzunge',
      mechanics: {
        ...NO_ITEM_MECHANICS,
        toggles: [{ changes: [{ kind: 'weaponDamageDice', dice: '2W6', damageType: 'fire', when: 'thisWeapon' }] }],
      },
    });

    const [toggle] = itemTogglesOf({ entry: anEntry({ equipped: false }), item: sword }, { effects: [], t });

    expect([toggle?.on, toggle?.blocked]).toEqual([false, true]);
  });
});
