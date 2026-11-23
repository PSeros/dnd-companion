import { describe, expect, it } from 'vitest';
import type { Item } from '../compendium/item';
import { NO_ITEM_MECHANICS } from '../compendium/itemMechanics';
import type { EffectChange } from '../effects/effectChange';
import type { EffectHolder } from '../effects/effectHolder';
import { asInventoryEntryId } from '../shared/ids';
import { NO_COINS } from './coins';
import { InvalidItemToggleError, type InventoryEntry } from './inventory';
import { ItemPowerError } from './itemPowers';
import { itemToggleEffect, ownChangesOf, switchItemToggle, withoutInactiveItemToggles } from './itemToggles';

const FIRE: EffectChange = { kind: 'weaponDamageDice', dice: '2W6', damageType: 'fire', when: 'thisWeapon' };
const LIGHT: EffectChange = { kind: 'sense', sense: 'darkvision', value: 12 };
const PLUS_ONE: EffectChange = { kind: 'weaponBonus', attack: 1, damage: 1, when: 'thisWeapon' };

const TONGUE: Item = {
  id: '2014:flammenzunge',
  slug: 'flammenzunge',
  source: 'srd51',
  edition: '2014',
  name: 'Flammenzunge',
  category: 'weapon',
  rarity: 'rare',
  variant: null,
  attunement: true,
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
  mechanics: { ...NO_ITEM_MECHANICS, passive: [{ change: PLUS_ONE }], toggles: [{ changes: [FIRE, LIGHT] }] },
  description: '',
};

function anEntry(id: string, changes: Partial<InventoryEntry> = {}): InventoryEntry {
  return {
    id: asInventoryEntryId(id),
    item: { source: 'compendium', reference: { id: TONGUE.id, name: TONGUE.name } },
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

describe('itemToggleEffect', () => {
  it('Given der erste Schalter der Flammenzunge, Then ist er eine Wirkung des Gegenstands bis zum Ausschalten', () => {
    expect(itemToggleEffect(anEntry('a'), TONGUE, 0)).toEqual({
      id: 'toggle:item:a:0',
      name: 'Flammenzunge',
      source: 'item',
      changes: [FIRE, LIGHT],
      duration: { kind: 'untilRemoved' },
    });
  });

  it('Given ein Schalter, den es nicht gibt, Then wirft es', () => {
    expect(() => itemToggleEffect(anEntry('a'), TONGUE, 1)).toThrow(InvalidItemToggleError);
  });
});

describe('ownChangesOf', () => {
  it('Given eine eingestimmte Flammenzunge mit eingeschaltetem Feuer, Then gelten +1 und das Feuer für sie', () => {
    const effects = [itemToggleEffect(anEntry('a'), TONGUE, 0)];

    expect(ownChangesOf(anEntry('a'), TONGUE, effects)).toEqual([PLUS_ONE, FIRE]);
  });

  it('Given das Feuer einer zweiten Flammenzunge, Then gilt es nicht für diese', () => {
    const effects = [itemToggleEffect(anEntry('b'), TONGUE, 0)];

    expect(ownChangesOf(anEntry('a'), TONGUE, effects)).toEqual([PLUS_ONE]);
  });

  it('Given eine nicht eingestimmte Flammenzunge, Then gilt ihr passiver Bonus nicht', () => {
    expect(ownChangesOf(anEntry('a', { attuned: false }), TONGUE, [])).toEqual([]);
  });
});

describe('switchItemToggle', () => {
  it('Given eine angelegte Flammenzunge, When das Feuer eingeschaltet wird, Then liegt die Wirkung an', () => {
    const holder = switchItemToggle(
      { effects: [] },
      {
        entry: anEntry('a'),
        item: TONGUE,
        toggleIndex: 0,
        anchorId: 'elaria',
      },
    );

    expect(holder.effects.map(({ id }) => id)).toEqual(['toggle:item:a:0']);
  });

  it('Given ein Schalter für 1 Minute, When er eingeschaltet wird, Then läuft er an Elarias Zug 10 Runden', () => {
    const timed = { ...TONGUE, mechanics: { ...TONGUE.mechanics, toggles: [{ changes: [], rounds: 10 }] } };

    const holder = switchItemToggle<EffectHolder>(
      { effects: [] },
      { entry: anEntry('a'), item: timed, toggleIndex: 0, anchorId: 'elaria' },
    );

    expect(holder.effects[0]?.duration).toEqual({
      kind: 'rounds',
      remaining: 10,
      total: 10,
      tickOn: 'startOfTurn',
      anchorId: 'elaria',
    });
  });

  it('Given eine Flammenzunge im Rucksack, When das Feuer eingeschaltet wird, Then wirft es', () => {
    const packed = anEntry('a', { equipped: false });

    expect(() =>
      switchItemToggle({ effects: [] }, { entry: packed, item: TONGUE, toggleIndex: 0, anchorId: 'elaria' }),
    ).toThrow(ItemPowerError);
  });

  it('Given das Feuer brennt und die Klinge ist eingepackt, When es ausgeschaltet wird, Then ist die Wirkung weg', () => {
    const burning = { effects: [itemToggleEffect(anEntry('a'), TONGUE, 0)] };

    const holder = switchItemToggle(burning, {
      entry: anEntry('a', { equipped: false }),
      item: TONGUE,
      toggleIndex: 0,
      anchorId: 'elaria',
    });

    expect(holder.effects).toEqual([]);
  });
});

describe('withoutInactiveItemToggles', () => {
  const resolve = () => TONGUE;
  const burning = { effects: [itemToggleEffect(anEntry('a'), TONGUE, 0), itemToggleEffect(anEntry('b'), TONGUE, 0)] };

  it('Given zwei brennende Flammenzungen und eine wird abgelegt, Then brennt nur noch die andere', () => {
    const inventory = { entries: [anEntry('a', { equipped: false }), anEntry('b')], coins: NO_COINS };

    const holder = withoutInactiveItemToggles(burning, inventory, resolve);

    expect(holder.effects.map(({ id }) => id)).toEqual(['toggle:item:b:0']);
  });

  it('Given eine brennende Flammenzunge, die entfernt wurde, Then ist ihr Feuer aus', () => {
    const holder = withoutInactiveItemToggles(burning, { entries: [anEntry('b')], coins: NO_COINS }, resolve);

    expect(holder.effects.map(({ id }) => id)).toEqual(['toggle:item:b:0']);
  });

  it('Given beide Flammenzungen angelegt, Then bleibt es dasselbe Objekt', () => {
    const inventory = { entries: [anEntry('a'), anEntry('b')], coins: NO_COINS };

    expect(withoutInactiveItemToggles(burning, inventory, resolve)).toBe(burning);
  });
});
