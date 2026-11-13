import { type CustomItem, type HomebrewContent, passiveMechanics } from '@dnd/domain';
import { CampaignItemsTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';

const amulet: CustomItem = {
  name: 'Amulett der Gezeiten',
  category: 'wondrous',
  rarity: 'uncommon',
  weight: null,
  cost: null,
  attunement: false,
  charges: null,
  container: false,
  weapon: null,
  armor: null,
  bonus: null,
  mechanics: passiveMechanics([{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 1 }]),
  description: '',
};
const content: HomebrewContent = { kind: 'item', item: amulet };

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
  const sheet = () => bed.getCharacter.execute({ actorId: lyra, characterId });
  const searchFor = (viewerId: typeof lyra) =>
    bed.items.search.execute({ filter: { edition: '2014' }, scope: { viewerId } });
  return { bed, mira, lyra, morn, campaignId, characterId, sheet, searchFor };
}

describe('Homebrew-Gegenstände', () => {
  it('Given ein ungeteiltes Amulett von Lyra, When die Schatzkammer durchsucht wird, Then findet nur Lyra es', async () => {
    const { bed, lyra, morn, searchFor } = await aTable();
    await bed.createHomebrew.execute({ actorId: lyra, edition: '2014', content });

    const names = async (viewer: typeof lyra) => (await searchFor(viewer)).map((item) => item.name);

    expect([
      (await names(lyra)).includes('Amulett der Gezeiten'),
      (await names(morn)).includes('Amulett der Gezeiten'),
    ]).toEqual([true, false]);
  });

  it('Given ein Amulett der SL mit RK +1, When sie es Elaria gibt, ohne es zu teilen, Then wirkt es auf Elarias Bogen', async () => {
    const { bed, mira, campaignId, characterId, sheet } = await aTable();
    const { id } = await bed.createHomebrew.execute({ actorId: mira, edition: '2014', content });
    const before = (await sheet()).sheet?.armorClass ?? 0;

    await bed.giveItem.execute({
      actorId: mira,
      campaignId,
      characterId,
      itemId: `homebrew:${id}`,
      baseItemId: null,
      quantity: 1,
      price: null,
    });

    expect((await sheet()).sheet?.armorClass).toBe(before + 1);
  });

  it('Given ein geteiltes Amulett in Elarias Inventar, When Lyra das Teilen beendet, Then behält Elaria es', async () => {
    const { bed, lyra, campaignId, characterId, sheet } = await aTable();
    const { id } = await bed.createHomebrew.execute({ actorId: lyra, edition: '2014', content });
    await bed.changeInventory.execute({
      actorId: lyra,
      characterId,
      change: { kind: 'addItem', itemId: `homebrew:${id}`, quantity: 1, containerId: null, baseItemId: null },
    });
    await bed.shareHomebrew.execute({ actorId: lyra, id, campaignId });

    await bed.unshareHomebrew.execute({ actorId: lyra, id, campaignId });

    expect((await sheet()).inventory.entries[0]?.item?.name).toBe('Amulett der Gezeiten');
  });
});
