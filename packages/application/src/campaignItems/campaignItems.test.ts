import {
  CampaignPermissionError,
  type CustomItem,
  type InventoryEntryId,
  NO_ITEM_MECHANICS,
  NotEnoughCoinsError,
} from '@dnd/domain';
import { CampaignItemsTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CampaignItemNotFoundError, CharacterNotFoundError } from '../errors';

const fang: CustomItem = {
  name: 'Giftzahn',
  category: 'weapon',
  rarity: 'rare',
  weight: 0.5,
  cost: { amount: 500, coin: 'gp' },
  attunement: false,
  charges: null,
  container: false,
  weapon: {
    category: 'simple',
    kind: 'melee',
    damage: { dice: '1W4', type: 'piercing' },
    extraDamage: [{ dice: '1W4', type: 'poison' }],
    ability: null,
    versatileDice: null,
    range: null,
    properties: ['finesse', 'light'],
    propertiesText: 'Finesse, Leicht',
    mastery: null,
  },
  armor: null,
  bonus: null,
  mechanics: NO_ITEM_MECHANICS,
  description: 'Tropft.',
};

const plate: CustomItem = {
  ...fang,
  name: 'Zwergenplatte',
  category: 'armor',
  rarity: null,
  cost: null,
  weapon: null,
  armor: { type: 'heavy', armorClass: 18, strength: null, stealthDisadvantage: true },
};

/** Mira leitet, Lyra spielt Elaria im Abenteuer, Morn spielt ohne Charakter mit. */
async function aTable() {
  const bed = new CampaignItemsTestbed();
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  const characterId = await bed.characterOf(lyra, 'Elaria');
  await bed.assignToCampaign.execute({ actorId: lyra, characterId, campaignId });
  const create = (item: CustomItem, visibility: 'public' | 'secret' = 'secret') =>
    bed.createCampaignItem.execute({ actorId: mira, campaignId, item, visibility });
  const give = (itemId: string, price: { coin: 'gp'; amount: number } | null = null) =>
    bed.giveItem.execute({ actorId: mira, campaignId, characterId, itemId, baseItemId: null, quantity: 1, price });
  const sheet = () => bed.getCharacter.execute({ actorId: lyra, characterId });
  return { bed, mira, lyra, morn, campaignId, characterId, create, give, sheet };
}

describe('Gegenstände des Abenteuers', () => {
  it('Given ein geheimer und ein öffentlicher Gegenstand, When ein Mitspieler die Liste ansieht, Then sieht er nur den öffentlichen', async () => {
    const { bed, morn, campaignId, create } = await aTable();
    await create(fang, 'secret');
    await create(plate, 'public');

    const list = await bed.listCampaignItems.execute({ actorId: morn, campaignId });

    expect([list.items.map((view) => view.item.name), list.managesItems]).toEqual([['Zwergenplatte'], false]);
  });

  it('Given ein geheimer Gegenstand, When ein Mitspieler ihn direkt abruft, Then gibt es ihn für ihn nicht', async () => {
    const { bed, morn, campaignId, create } = await aTable();
    const { id } = await create(fang, 'secret');

    const reading = bed.getCampaignItem.execute({ actorId: morn, campaignId, id });

    await expect(reading).rejects.toThrow(CampaignItemNotFoundError);
  });

  it('Given ein Mitspieler, When er einen Gegenstand anlegen will, Then fehlt ihm die Berechtigung', async () => {
    const { bed, lyra, campaignId } = await aTable();

    const creating = bed.createCampaignItem.execute({ actorId: lyra, campaignId, item: fang, visibility: 'public' });

    await expect(creating).rejects.toThrow(CampaignPermissionError);
  });

  it('Given ein geheimer Giftzahn, When die SL ihn Elaria gibt, Then liegt er neu im Inventar, mit beiden Schadensteilen', async () => {
    const { create, give, sheet } = await aTable();
    const { id } = await create(fang, 'secret');

    await give(`campaign:${id}`);

    const entry = (await sheet()).inventory.entries[0];
    expect([entry?.item?.name, entry?.entry.received, entry?.attack?.extraDamage]).toEqual([
      'Giftzahn',
      true,
      [{ dice: '1W4', type: 'poison' }],
    ]);
  });

  it('Given eine gegebene Zwergenplatte, When die SL ihre RK auf 19 ändert, Then gilt das auch für Elaria', async () => {
    const { bed, mira, campaignId, create, give, sheet } = await aTable();
    const { id } = await create(plate);
    await give(`campaign:${id}`);

    await bed.updateCampaignItem.execute({
      actorId: mira,
      campaignId,
      id,
      item: { ...plate, armor: { type: 'heavy', armorClass: 19, strength: null, stealthDisadvantage: true } },
      visibility: 'secret',
    });

    expect((await sheet()).sheet?.armorClass).toBe(19);
  });

  it('Given 10 GM bei Elaria, When die SL einen Dolch für 8 GM gibt, Then bleiben 2 GM', async () => {
    const { bed, lyra, characterId, give, sheet } = await aTable();
    await bed.changeInventory.execute({
      actorId: lyra,
      characterId,
      change: { kind: 'addCoins', amount: { coin: 'gp', amount: 10 } },
    });

    await give('2014:dolch', { coin: 'gp', amount: 8 });

    expect((await sheet()).inventory.coins.gp).toBe(2);
  });

  it('Given kein Geld bei Elaria, When sie für einen Gegenstand bezahlen soll, Then bekommt sie ihn nicht', async () => {
    const { give, sheet } = await aTable();

    await expect(give('2014:dolch', { coin: 'gp', amount: 8 })).rejects.toThrow(NotEnoughCoinsError);
    expect((await sheet()).inventory.entries).toEqual([]);
  });

  it('Given ein Charakter außerhalb des Abenteuers, When die SL ihm etwas geben will, Then gibt es ihn für sie nicht', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    const outsider = await bed.characterOf(lyra, 'Nebenher');

    const giving = bed.giveItem.execute({
      actorId: mira,
      campaignId,
      characterId: outsider,
      itemId: '2014:dolch',
      baseItemId: null,
      quantity: 1,
      price: null,
    });

    await expect(giving).rejects.toThrow(CharacterNotFoundError);
  });

  it('Given ein neuer Gegenstand, When Elaria ihn ansieht, Then ist er nicht mehr neu', async () => {
    const { bed, lyra, characterId, give, sheet } = await aTable();
    await give('2014:dolch');
    const entryId = (await sheet()).inventory.entries[0]?.entry.id;

    await bed.changeInventory.execute({
      actorId: lyra,
      characterId,
      change: { kind: 'markSeen', entryId: entryId as InventoryEntryId },
    });

    expect((await sheet()).inventory.entries[0]?.entry.received).toBe(false);
  });

  it('Given ein gegebener Gegenstand, When die SL ihn löscht, Then bleibt der Eintrag mit Namen stehen', async () => {
    const { bed, mira, campaignId, create, give, sheet } = await aTable();
    const { id } = await create(fang);
    await give(`campaign:${id}`);

    await bed.deleteCampaignItem.execute({ actorId: mira, campaignId, id });

    const entry = (await sheet()).inventory.entries[0];
    expect([entry?.entry.item.source === 'compendium' && entry.entry.item.reference.name, entry?.item]).toEqual([
      'Giftzahn',
      null,
    ]);
  });
});
