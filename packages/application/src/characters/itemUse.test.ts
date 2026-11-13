import { aSpell, anItem, CHARACTER_CATALOG, CHARACTER_ITEMS, CharacterTestbed } from '@dnd/testing';
import {
  InvalidInventoryEntryError,
  type InventoryEntryId,
  type ItemMechanics,
  ItemPowerError,
  NO_ENTRY_MECHANICS,
  NO_ITEM_MECHANICS,
  plainCharges,
} from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import type { CopyChoice, InventoryChange } from './inventoryChange';
import type { StateChange } from './stateChange';

const ONE_ALLY = { allies: 1, perSlotAbove: 0 };
const mechanicsWith = (changes: Partial<ItemMechanics>): ItemMechanics => ({ ...NO_ITEM_MECHANICS, ...changes });

const CURE_WOUNDS = aSpell({
  name: 'Wunden heilen',
  level: 1,
  mechanics: { ...NO_ENTRY_MECHANICS, actions: [{ kind: 'heal', targets: ONE_ALLY, amount: 'entered' }] },
});
const STAFF = anItem({
  name: 'Stab der Heilung',
  category: 'staff',
  rarity: 'rare',
  attunement: true,
  charges: { maximum: 10, recharge: { on: 'dawn', amount: { dice: '1W6+4' } }, start: 'full' },
  mechanics: mechanicsWith({
    powers: [
      {
        name: 'Wunden heilen',
        effect: { kind: 'spell', spell: 'Wunden heilen' },
        cost: { kind: 'charges', amount: 1, perLevelAbove: 1, maxLevel: 4 },
      },
    ],
  }),
});
const WEB_WAND = anItem({
  name: 'Zauberstab der Netze',
  category: 'wand',
  rarity: 'uncommon',
  charges: plainCharges(7),
  mechanics: mechanicsWith({
    powers: [
      { name: 'Spinnennetz', effect: { kind: 'spell', spell: 'Spinnennetz' }, cost: { kind: 'charges', amount: 1 } },
    ],
  }),
});
const POTION = anItem({
  name: 'Heiltrank',
  category: 'potion',
  rarity: 'common',
  mechanics: mechanicsWith({
    powers: [
      {
        name: 'Trinken',
        effect: { kind: 'actions', actions: [{ kind: 'heal', targets: ONE_ALLY, amount: 'entered' }] },
        cost: { kind: 'consume' },
      },
    ],
  }),
});
const AMULET = anItem({
  name: 'Seelenamulett',
  category: 'wondrous',
  rarity: 'rare',
  charges: { maximum: 20, recharge: null, start: 'empty', gainOnDamage: { divisor: 2 } },
  mechanics: mechanicsWith({
    powers: [
      {
        name: 'Freisetzen',
        effect: {
          kind: 'actions',
          actions: [{ kind: 'temporaryHitPoints', targets: { ...ONE_ALLY, self: true }, amount: 'spentCharges' }],
        },
        cost: { kind: 'allCharges' },
        uses: { count: 1, recharge: 'longRest' },
      },
    ],
  }),
});
const MANUAL = anItem({
  name: 'Handbuch der körperlichen Gesundheit',
  slug: 'handbuch',
  category: 'wondrous',
  rarity: 'veryRare',
  mechanics: mechanicsWith({
    powers: [
      {
        name: 'Studieren',
        effect: {
          kind: 'adjustment',
          change: { kind: 'stat', stat: 'constitution', operation: 'add', value: 2, maximum: 22 },
        },
        cost: { kind: 'consume' },
      },
    ],
  }),
});
const TONGUE = anItem({
  name: 'Flammenzunge',
  category: 'weapon',
  rarity: 'rare',
  attunement: true,
  weapon: CHARACTER_ITEMS.find(({ name }) => name === 'Dolch')?.weapon ?? null,
  mechanics: mechanicsWith({
    toggles: [{ changes: [{ kind: 'weaponDamageDice', dice: '2W6', damageType: 'fire', when: 'thisWeapon' }] }],
  }),
});

const RESISTANCE = anItem({
  name: 'Trank des Widerstands',
  category: 'potion',
  rarity: 'uncommon',
  mechanics: mechanicsWith({
    variants: [
      { name: 'Feuer', passive: [], powers: [] },
      { name: 'Kälte', passive: [], powers: [] },
    ],
  }),
});
const SCROLL = anItem({
  name: 'Zauberschriftrolle',
  category: 'scroll',
  rarity: 'varies',
  mechanics: mechanicsWith({ spellScroll: true }),
});
const LIGHTNING_WAND = anItem({
  name: 'Zauberstab der Blitze',
  category: 'wand',
  rarity: 'rare',
  charges: { maximum: 7, recharge: { on: 'dawn', amount: { dice: '1W6+1' } }, start: { dice: '1W6+1' } },
});

async function aParty() {
  const bed = new CharacterTestbed({
    ...CHARACTER_CATALOG,
    spells: [...(CHARACTER_CATALOG.spells ?? []), CURE_WOUNDS],
    items: [...CHARACTER_ITEMS, STAFF, WEB_WAND, POTION, AMULET, MANUAL, TONGUE, RESISTANCE, SCROLL, LIGHTNING_WAND],
  });
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  const elaria = await bed.characterOf(lyra, 'Elaria');
  const marik = await bed.characterOf(morn, 'Marik');
  await bed.assignToCampaign.execute({ actorId: lyra, characterId: elaria, campaignId });
  await bed.assignToCampaign.execute({ actorId: morn, characterId: marik, campaignId });
  const change = (next: StateChange) => bed.changeState.execute({ actorId: lyra, characterId: elaria, change: next });
  const changeInventory = (next: InventoryChange) =>
    bed.changeInventory.execute({ actorId: lyra, characterId: elaria, change: next });
  const view = () => bed.getCharacter.execute({ actorId: lyra, characterId: elaria });
  const marikState = async () =>
    (await bed.getCharacter.execute({ actorId: morn, characterId: marik })).character.state;
  const damageMarik = (amount: number) =>
    bed.changeState.execute({ actorId: morn, characterId: marik, change: { kind: 'damage', amount } });
  /** Was am Körper ankommt, ist angelegt; eingestimmt wird, wenn der Gegenstand es verlangt. */
  const carry = async (itemId: string, quantity = 1): Promise<InventoryEntryId> => {
    await changeInventory({ kind: 'addItem', itemId, quantity, containerId: null, baseItemId: null });
    const entries = (await view()).inventory.entries;
    const last = entries[entries.length - 1];
    const entryId = last?.entry.id as InventoryEntryId;
    if (last?.item?.attunement === true) {
      await changeInventory({ kind: 'setAttunement', entryId, attuned: true });
    }
    return entryId;
  };
  const entryOf = async (entryId: InventoryEntryId) =>
    (await view()).character.inventory.entries.find(({ id }) => id === entryId);
  const add = (itemId: string, copy: CopyChoice) =>
    changeInventory({ kind: 'addItem', itemId, quantity: 1, containerId: null, baseItemId: null, copy });
  return { elaria, marik, change, changeInventory, view, marikState, damageMarik, carry, entryOf, add };
}

describe('Zauber aus Gegenständen', () => {
  it('Given ein Stab der Heilung, When Wunden heilen auf Grad 2 gewirkt wird, Then sind 2 Ladungen verbraucht', async () => {
    const { marik, change, carry, entryOf } = await aParty();
    const staff = await carry(STAFF.id);

    await change({ kind: 'useItem', entryId: staff, power: 'Wunden heilen', level: 2, targetIds: [marik], healing: 5 });

    expect((await entryOf(staff))?.chargesUsed).toBe(2);
  });

  it('Given ein verletzter Kamerad, When der Stab ihn heilt, Then hat er die eingetippte Heilung zurück', async () => {
    const { marik, change, carry, marikState, damageMarik } = await aParty();
    const staff = await carry(STAFF.id);
    await damageMarik(5);
    const before = (await marikState()).hitPoints;

    await change({ kind: 'useItem', entryId: staff, power: 'Wunden heilen', targetIds: [marik], healing: 3 });

    expect((await marikState()).hitPoints - before).toBe(3);
  });

  it('Given ein Zauberstab der Netze, When Spinnennetz gewirkt wird, Then konzentriert sich der Träger ohne Platz', async () => {
    const { change, carry, view } = await aParty();
    const wand = await carry(WEB_WAND.id);

    await change({ kind: 'useItem', entryId: wand, power: 'Spinnennetz' });

    const { character, sheet } = await view();
    expect([
      character.state.concentratingOn,
      sheet?.resources.every(({ remaining, pool }) => remaining === pool.maximum),
    ]).toEqual(['Spinnennetz', true]);
  });

  it('Given ein Stab ohne Ladungen, When gewirkt wird, Then wird abgelehnt', async () => {
    const { change, changeInventory, carry } = await aParty();
    const staff = await carry(STAFF.id);
    await changeInventory({ kind: 'useCharges', entryId: staff, delta: 10 });

    await expect(change({ kind: 'useItem', entryId: staff, power: 'Wunden heilen' })).rejects.toThrow(ItemPowerError);
  });
});

describe('Benutzen', () => {
  it('Given zwei Heiltränke, When einer für 7 TP getrunken wird, Then bleibt einer und die TP steigen', async () => {
    const { elaria, change, carry, view } = await aParty();
    const potions = await carry(POTION.id, 2);
    await change({ kind: 'damage', amount: 4 });

    await change({ kind: 'useItem', entryId: potions, power: 'Trinken', targetIds: [elaria], healing: 7 });

    const { character, sheet } = await view();
    expect([character.inventory.entries.find(({ id }) => id === potions)?.quantity, character.state.hitPoints]).toEqual(
      [1, sheet?.hitPoints.maximum],
    );
  });

  it('Given ein Seelenamulett mit 7 gesammelten Punkten, When es freigesetzt wird, Then gibt es 7 temporäre TP', async () => {
    const { elaria, change, changeInventory, carry, view } = await aParty();
    const amulet = await carry(AMULET.id);
    await changeInventory({ kind: 'useCharges', entryId: amulet, delta: -7 });

    await change({ kind: 'useItem', entryId: amulet, power: 'Freisetzen', targetIds: [elaria] });

    const { character } = await view();
    const entry = character.inventory.entries.find(({ id }) => id === amulet);
    expect([character.state.temporaryHitPoints, entry?.chargesUsed, entry?.powersUsed]).toEqual([
      7,
      20,
      { Freisetzen: 1 },
    ]);
  });

  it('Given ein Handbuch der körperlichen Gesundheit, When es studiert wird, Then steigt die Konstitution dauerhaft um 2', async () => {
    const { change, carry, view } = await aParty();
    const manual = await carry(MANUAL.id);
    const before = (await view()).sheet?.abilities.constitution.score ?? 0;

    await change({ kind: 'useItem', entryId: manual, power: 'Studieren' });

    const { character, sheet } = await view();
    expect([
      (sheet?.abilities.constitution.score ?? 0) - before,
      character.build.adjustments.map(({ name }) => name),
      character.inventory.entries.find(({ id }) => id === manual)?.quantity,
    ]).toEqual([2, ['Handbuch der körperlichen Gesundheit'], 0]);
  });
});

describe('Schalter an Gegenständen', () => {
  it('Given eine angelegte Flammenzunge, When das Feuer eingeschaltet wird, Then trifft sie mit 2W6 Feuer mehr', async () => {
    const { change, carry, view } = await aParty();
    const tongue = await carry(TONGUE.id);

    await change({ kind: 'toggleItem', entryId: tongue, toggleIndex: 0 });

    const entry = (await view()).inventory.entries.find(({ entry: candidate }) => candidate.id === tongue);
    expect(entry?.attack?.extraDamage).toEqual([{ dice: '2W6', type: 'fire' }]);
  });

  it('Given die Flammenzunge brennt, When sie abgelegt wird, Then ist das Feuer aus', async () => {
    const { change, changeInventory, carry, view } = await aParty();
    const tongue = await carry(TONGUE.id);
    await change({ kind: 'toggleItem', entryId: tongue, toggleIndex: 0 });

    await changeInventory({ kind: 'setEquipped', entryId: tongue, equipped: false });

    expect((await view()).character.state.effects).toEqual([]);
  });
});

describe('Aufladen', () => {
  it('Given ein Stab mit 6 verbrauchten Ladungen, When lange gerastet und 1W6+4 = 5 eingetippt wird, Then fehlt noch eine', async () => {
    const { change, changeInventory, carry, entryOf } = await aParty();
    const staff = await carry(STAFF.id);
    await changeInventory({ kind: 'useCharges', entryId: staff, delta: 6 });

    await change({ kind: 'longRest', recharges: [{ entryId: staff, rolled: 5 }] });

    expect((await entryOf(staff))?.chargesUsed).toBe(1);
  });

  it('Given das Seelenamulett ist freigesetzt, When lange gerastet wird, Then geht es wieder', async () => {
    const { elaria, change, changeInventory, carry, entryOf } = await aParty();
    const amulet = await carry(AMULET.id);
    await changeInventory({ kind: 'useCharges', entryId: amulet, delta: -3 });
    await change({ kind: 'useItem', entryId: amulet, power: 'Freisetzen', targetIds: [elaria] });

    await change({ kind: 'longRest' });

    expect((await entryOf(amulet))?.powersUsed).toEqual({});
  });
});

describe('Hinzufügen', () => {
  it('Given ein Trank des Widerstands, When er mit der Sorte Feuer hinzukommt, Then heißt er danach', async () => {
    const { add, view } = await aParty();

    await add(RESISTANCE.id, { variant: 'Feuer' });

    expect((await view()).inventory.entries.map(({ item }) => item?.name)).toEqual(['Trank des Widerstands (Feuer)']);
  });

  it('Given ein Trank des Widerstands, When eine unbekannte Sorte gewählt wird, Then wird abgelehnt', async () => {
    const { add } = await aParty();

    await expect(add(RESISTANCE.id, { variant: 'Säure' })).rejects.toThrow(InvalidInventoryEntryError);
  });

  it('Given eine Zauberschriftrolle, When Spinnennetz auf Grad 3 gewählt wird, Then trägt die Rolle Zauber, Grad, SG und Angriff', async () => {
    const { add, view } = await aParty();

    await add(SCROLL.id, { scroll: { spellId: '2014:spinnennetz', level: 3 } });

    const [scroll] = (await view()).inventory.entries;
    expect([scroll?.item?.name, scroll?.item?.mechanics.powers.map(({ effect }) => effect)]).toEqual([
      'Zauberschriftrolle (Spinnennetz)',
      [{ kind: 'spell', spell: 'Spinnennetz', level: 3, saveDc: 15, attackBonus: 7 }],
    ]);
  });

  it('Given eine Zauberschriftrolle, When ein Zauber gewählt wird, den es nicht gibt, Then wird abgelehnt', async () => {
    const { add } = await aParty();

    await expect(add(SCROLL.id, { scroll: { spellId: '2014:gibt-es-nicht', level: 1 } })).rejects.toThrow(
      InvalidInventoryEntryError,
    );
  });

  it('Given ein Heiltrank, When eine Schriftrolle daraus werden soll, Then wird abgelehnt', async () => {
    const { add } = await aParty();

    await expect(add(POTION.id, { scroll: { spellId: '2014:spinnennetz', level: 2 } })).rejects.toThrow(
      InvalidInventoryEntryError,
    );
  });

  it('Given ein Zauberstab mit gewürfeltem Startbestand, When 4 eingetippt werden, Then hat er 4 von 7 Ladungen', async () => {
    const { add, view } = await aParty();

    await add(LIGHTNING_WAND.id, { rolledCharges: 4 });

    expect((await view()).character.inventory.entries.map(({ chargesUsed }) => chargesUsed)).toEqual([3]);
  });

  it('Given ein Seelenamulett, das leer beginnt, When es hinzukommt, Then sind alle Ladungen verbraucht', async () => {
    const { add, view } = await aParty();

    await add(AMULET.id, {});

    expect((await view()).character.inventory.entries.map(({ chargesUsed }) => chargesUsed)).toEqual([20]);
  });
});
