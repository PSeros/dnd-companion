import { CampaignEditionMismatchError, homebrewFeature, type LevelUp } from '@dnd/domain';
import { aMonster, anIronSkinFeat, CHARACTER_CATALOG, CharacterTestbed, HIGH_ELF_WIZARD_BUILD } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CharacterNotFoundError } from '../errors';

const PNG = { bytes: new Uint8Array([137, 80, 78, 71]), contentType: 'image/png' };

/** Mira leitet, Lyra und Morn spielen mit; Lyras Elaria spielt im Abenteuer. */
async function aTable(catalog = CHARACTER_CATALOG) {
  const bed = new CharacterTestbed(catalog);
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  const characterId = await bed.characterOf(lyra, 'Elaria');
  await bed.updateProfile.execute({ actorId: lyra, characterId, profile: 'Sammelt seltsame Federn.' });
  await bed.assignToCampaign.execute({ actorId: lyra, characterId, campaignId });
  return { bed, mira, lyra, morn, campaignId, characterId };
}

describe('GetCampaignHeroes', () => {
  it('Given Elaria im Abenteuer, When ein Mitspieler die Helden ansieht, Then sieht er Profil, Volk und Klasse, aber keine Werte', async () => {
    const { bed, morn, campaignId } = await aTable();

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: morn, campaignId });

    expect(
      heroes.map((hero) => [hero.summary.name, hero.summary.species, hero.playerName, hero.profile, hero.stats]),
    ).toEqual([['Elaria', 'Hochelf', 'Lyra', 'Sammelt seltsame Federn.', null]]);
  });

  it('Given Elaria mit Lyras eigenem Talent RK +1, When die SL die Helden ansieht, Then zählt es mit', async () => {
    const { bed, mira, lyra, campaignId, characterId } = await aTable();
    const { id } = await bed.createHomebrew.execute({ actorId: lyra, edition: '2014', content: anIronSkinFeat() });
    const featId = homebrewFeature(await bed.getHomebrew.execute({ actorId: lyra, id }))?.id ?? '';
    const toLevel2: LevelUp = {
      target: { kind: 'existing', index: 0 },
      hitPointRoll: null,
      subclass: 'Hervorrufer',
      feat: null,
      skills: [],
      featureChoices: [],
    };
    for (const levelUp of [toLevel2, { ...toLevel2, subclass: null }]) {
      await bed.levelUp.execute({ actorId: lyra, characterId, levelUp, spells: { learn: [], forget: [] } });
    }
    await bed.levelUp.execute({
      actorId: lyra,
      characterId,
      levelUp: { ...toLevel2, subclass: null, feat: { kind: 'feat', id: featId, name: 'Eiserne Haut', ability: null } },
      spells: { learn: [], forget: [] },
    });

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: mira, campaignId });

    expect(heroes[0]?.stats?.armorClass).toBe(14);
  });

  it('Given Elaria im Abenteuer, When die SL die Helden ansieht, Then sieht sie TP und RK', async () => {
    const { bed, mira, campaignId } = await aTable();

    const { heroes, seesSheets } = await bed.getCampaignHeroes.execute({ actorId: mira, campaignId });

    expect([seesSheets, heroes[0]?.stats?.hitPoints, heroes[0]?.stats?.armorClass]).toEqual([true, 7, 13]);
  });

  it('Given ein zweiter eigener Charakter, When Lyra die Helden ansieht, Then kann sie ihn noch einbringen', async () => {
    const { bed, lyra, campaignId } = await aTable();
    await bed.characterOf(lyra, 'Thorek');

    const { bringable } = await bed.getCampaignHeroes.execute({ actorId: lyra, campaignId });

    expect(bringable.map((character) => character.name)).toEqual(['Thorek']);
  });
});

describe('Gefährten in der Helden-Übersicht', () => {
  const wolf = aMonster({ name: 'Wolf' });

  async function aTableWithWolves() {
    const table = await aTable({ ...CHARACTER_CATALOG, monsters: [wolf] });
    await table.bed.changeCompanions.execute({
      actorId: table.lyra,
      characterId: table.characterId,
      change: { kind: 'call', creatureId: wolf.id, count: 2, bonded: false },
    });
    return table;
  }

  it('Given zwei gerufene Wölfe, When ein Mitspieler die Helden ansieht, Then sieht er sie mit Zustand statt TP', async () => {
    const { bed, morn, campaignId } = await aTableWithWolves();

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: morn, campaignId });

    expect(heroes[0]?.companions.map(({ name, count, health }) => [name, count, health])).toEqual([
      ['Wolf', 2, { kind: 'status', status: 'healthy' }],
    ]);
  });

  it('Given zwei gerufene Wölfe, When die SL die Helden ansieht, Then sieht sie die summierten TP', async () => {
    const { bed, mira, campaignId } = await aTableWithWolves();

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: mira, campaignId });

    expect(heroes[0]?.companions[0]?.health).toEqual({ kind: 'exact', current: 22, maximum: 22 });
  });
});

describe('TP fremder Helden', () => {
  it('Given Elaria mit 2 von 7 TP, When ein Mitspieler die Helden ansieht, Then sieht er nur den Zustand', async () => {
    const { bed, lyra, morn, campaignId, characterId } = await aTable();
    await bed.changeState.execute({ actorId: lyra, characterId, change: { kind: 'damage', amount: 5 } });

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: morn, campaignId });

    expect(heroes[0]?.health).toEqual({ kind: 'status', status: 'critical' });
  });

  it('Given die SL erlaubt genaue Werte, When ein Mitspieler die Helden ansieht, Then sieht er die TP', async () => {
    const { bed, mira, morn, campaignId } = await aTable();
    await bed.updateCampaignRules.execute({
      actorId: mira,
      campaignId,
      rules: { encumbrance: 'standard', wildShapeCreatures: 'beasts', hitPointVisibility: 'exact' },
    });

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: morn, campaignId });

    expect(heroes[0]?.health).toEqual({ kind: 'exact', current: 7, maximum: 7 });
  });

  it('Given nur der Zustand ist erlaubt, When Lyra ihren eigenen Helden ansieht, Then sieht sie die TP', async () => {
    const { bed, lyra, campaignId } = await aTable();

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: lyra, campaignId });

    expect(heroes[0]?.health).toEqual({ kind: 'exact', current: 7, maximum: 7 });
  });
});

describe('TP-Stufe „nichts“', () => {
  const CATALOG = { ...CHARACTER_CATALOG, monsters: [aMonster({ name: 'Wolf' })] };

  async function aSecretTable() {
    const table = await aTable(CATALOG);
    const { bed, mira, lyra, campaignId, characterId } = table;
    await bed.updateCampaignRules.execute({
      actorId: mira,
      campaignId,
      rules: { encumbrance: 'standard', wildShapeCreatures: 'beasts', hitPointVisibility: 'none' },
    });
    await bed.changeCompanions.execute({
      actorId: lyra,
      characterId,
      change: { kind: 'favorite', creatureId: '2014:wolf' },
    });
    await bed.changeCompanions.execute({
      actorId: lyra,
      characterId,
      change: { kind: 'call', creatureId: '2014:wolf', count: 1, bonded: false },
    });
    return table;
  }

  it('Given nichts erlaubt, When ein Mitspieler die Helden ansieht, Then erfährt er nichts über TP und Wesen', async () => {
    const { bed, morn, campaignId } = await aSecretTable();

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: morn, campaignId });

    expect([heroes[0]?.health, heroes[0]?.companions[0]?.health]).toEqual([{ kind: 'hidden' }, { kind: 'hidden' }]);
  });

  it('Given nichts erlaubt, When Lyra ihren eigenen Helden ansieht, Then sieht sie die TP', async () => {
    const { bed, lyra, campaignId } = await aSecretTable();

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: lyra, campaignId });

    expect(heroes[0]?.health).toEqual({ kind: 'exact', current: 7, maximum: 7 });
  });

  it('Given nichts erlaubt, When die SL die Helden ansieht, Then sieht sie die TP', async () => {
    const { bed, mira, campaignId } = await aSecretTable();

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: mira, campaignId });

    expect(heroes[0]?.health).toEqual({ kind: 'exact', current: 7, maximum: 7 });
  });
});

describe('Sichtbarkeit des Bogens', () => {
  it('Given Elaria im Abenteuer, When die SL den Bogen öffnet, Then sieht sie ihn als Spielleitung', async () => {
    const { bed, mira, characterId } = await aTable();

    const view = await bed.getCharacter.execute({ actorId: mira, characterId });

    expect([view.access, view.campaign?.name]).toEqual(['gameMaster', 'Grabmal der Vernichtung']);
  });

  it('Given Elaria im Abenteuer, When ein Mitspieler den Bogen öffnen will, Then gibt es ihn für ihn nicht', async () => {
    const { bed, morn, characterId } = await aTable();

    await expect(bed.getCharacter.execute({ actorId: morn, characterId })).rejects.toThrow(CharacterNotFoundError);
  });

  it('Given Elaria mit Bild im Abenteuer, When ein Mitspieler das Bild abruft, Then bekommt er es', async () => {
    const { bed, lyra, morn, characterId } = await aTable();
    await bed.setPortrait.execute({ actorId: lyra, characterId, image: PNG });

    const portrait = await bed.getPortrait.execute({ actorId: morn, characterId });

    expect(portrait.contentType).toBe('image/webp');
  });

  it('Given Elaria im Abenteuer, When jemand außerhalb das Profil abruft, Then gibt es sie für ihn nicht', async () => {
    const { bed, characterId } = await aTable();

    await expect(bed.getProfile.execute({ actorId: bed.user('Fremd'), characterId })).rejects.toThrow(
      CharacterNotFoundError,
    );
  });

  it('Given die SL wählt die Variante Belastung, When Lyra ihren Bogen öffnet, Then gilt sie auch dort', async () => {
    const { bed, mira, lyra, campaignId, characterId } = await aTable();
    await bed.updateCampaignRules.execute({
      actorId: mira,
      campaignId,
      rules: { encumbrance: 'variant', wildShapeCreatures: 'beasts', hitPointVisibility: 'status' },
    });

    const view = await bed.getCharacter.execute({ actorId: lyra, characterId });

    expect(view.inventory.encumbrance?.rule).toBe('variant');
  });
});

describe('Zuweisung', () => {
  it('Given Lyra verlässt das Abenteuer, When die SL die Helden ansieht, Then ist Elaria nicht mehr dabei', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    await bed.removeMember.execute({ actorId: lyra, campaignId, memberId: lyra });

    const { heroes } = await bed.getCampaignHeroes.execute({ actorId: mira, campaignId });

    expect(heroes).toEqual([]);
  });

  it('Given ein Abenteuer nach 2024er Regeln, When Lyra ihren 2014er Charakter einbringt, Then passt die Regelversion nicht', async () => {
    const { bed, mira, lyra, characterId } = await aTable();
    const campaignId = await bed.createCampaign.execute({
      actorId: mira,
      name: 'Neue Runde',
      description: '',
      edition: '2024',
    });
    await bed.join(campaignId.campaignId, { invitedBy: mira, userId: lyra });

    await expect(
      bed.assignToCampaign.execute({ actorId: lyra, characterId, campaignId: campaignId.campaignId }),
    ).rejects.toThrow(CampaignEditionMismatchError);
  });

  it('Given Elaria im Abenteuer, When Lyra sie herausnimmt, Then sieht die SL ihren Bogen nicht mehr', async () => {
    const { bed, mira, lyra, characterId } = await aTable();
    await bed.unassign.execute({ actorId: lyra, characterId });

    await expect(bed.getCharacter.execute({ actorId: mira, characterId })).rejects.toThrow(CharacterNotFoundError);
  });

  it('Given ein Testcharakter ohne Abenteuer, When er angelegt wird, Then hat er ein leeres Profil', async () => {
    const bed = new CharacterTestbed();
    const lyra = bed.user('Lyra');
    const { characterId } = await bed.createCharacter.execute({
      actorId: lyra,
      name: 'Elaria',
      edition: '2014',
      build: HIGH_ELF_WIZARD_BUILD,
    });

    const profile = await bed.getProfile.execute({ actorId: lyra, characterId });

    expect([profile.profile, profile.campaign, profile.access]).toEqual(['', null, 'owner']);
  });
});
