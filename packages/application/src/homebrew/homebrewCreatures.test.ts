import { InvalidCastTargetsError, InvalidHomebrewError, NO_ENTRY_MECHANICS } from '@dnd/domain';
import { aFeature, aHomebrewCreature, aMonster, aSpell, CHARACTER_CATALOG, CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import type { SpellChange } from '../characters/spellChange';
import type { StateChange } from '../characters/stateChange';
import { CompendiumEntryNotFoundError } from '../errors';

const OWL = aMonster({ name: 'Eule' });
const FIND_FAMILIAR = aSpell({
  name: 'Vertrauten finden',
  level: 1,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [{ kind: 'summon', creatures: ['Eule'], count: 1, exclusive: true }],
  },
});
const LIGHT = aSpell({ name: 'Moorlicht', level: 1, classes: ['wizard'] });
const CALL = aFeature({
  name: 'Ruf des Moors',
  kind: 'classFeature',
  origin: 'Magier',
  characterClass: 'wizard',
  level: 1,
});

const learn = (spellId: string): SpellChange => ({ kind: 'learn', spellId, className: 'Magier' });
const prepare = (spellId: string): SpellChange => ({
  kind: 'setPrepared',
  spellId,
  className: 'Magier',
  prepared: true,
});

/** Mira leitet; Lyra spielt Elaria (Magierin) und Morn spielt im selben Abenteuer. */
async function aTable() {
  const bed = new CharacterTestbed({
    ...CHARACTER_CATALOG,
    features: [...(CHARACTER_CATALOG.features ?? []), CALL],
    spells: [...(CHARACTER_CATALOG.spells ?? []), FIND_FAMILIAR, LIGHT],
    monsters: [OWL],
  });
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  const characterId = await bed.characterOf(lyra, 'Elaria');
  await bed.assignToCampaign.execute({ actorId: lyra, characterId, campaignId });
  for (const { id } of [FIND_FAMILIAR, LIGHT]) {
    await bed.changeSpells.execute({ actorId: lyra, characterId, change: learn(id) });
    await bed.changeSpells.execute({ actorId: lyra, characterId, change: prepare(id) });
  }
  const created = async (ownerId: typeof lyra, ...creature: Parameters<typeof aHomebrewCreature>) => {
    const content = aHomebrewCreature(...creature);
    const { id } = await bed.createHomebrew.execute({ actorId: ownerId, edition: '2014', content });
    return { id, creatureId: `homebrew:${id}` };
  };
  const share = (ownerId: typeof lyra, id: Awaited<ReturnType<typeof created>>['id']) =>
    bed.shareHomebrew.execute({ actorId: ownerId, id, campaignId });
  const sees = async (viewerId: typeof lyra) =>
    (await bed.monsters.search.execute({ filter: {}, scope: { viewerId } })).some(
      ({ name }) => name === 'Moorschreiter',
    );
  const change = (next: StateChange) => bed.changeState.execute({ actorId: lyra, characterId, change: next });
  const view = () => bed.getCharacter.execute({ actorId: lyra, characterId });
  return { bed, mira, lyra, morn, campaignId, characterId, created, share, sees, change, view };
}

describe('Homebrew-Kreaturen im Bestiarium', () => {
  it('Given eine ungeteilte Kreatur, When das Bestiarium durchsucht wird, Then sieht sie nur ihr Besitzer', async () => {
    const { mira, lyra, created, sees } = await aTable();
    await created(mira);

    expect([await sees(mira), await sees(lyra)]).toEqual([true, false]);
  });

  it('Given eine öffentliche Kreatur der SL, When sie geteilt wird, Then sehen sie die Mitspieler', async () => {
    const { mira, lyra, created, share, sees } = await aTable();
    const { id } = await created(mira);

    await share(mira, id);

    expect(await sees(lyra)).toBe(true);
  });

  it('Given eine geheime Kreatur eines Mitspielers, When er sie teilt, Then sieht sie die SL, aber kein anderer Mitspieler', async () => {
    const { mira, lyra, morn, created, share, sees } = await aTable();
    const { id } = await created(lyra, { visibility: 'secret' });

    await share(lyra, id);

    expect([await sees(lyra), await sees(mira), await sees(morn)]).toEqual([true, true, false]);
  });

  it('Given eine geheime geteilte Kreatur, When ein Mitspieler sie sucht oder ihre Seite öffnet, Then gibt es sie nicht', async () => {
    const { bed, mira, lyra, created, share } = await aTable();
    const { id } = await created(mira, { visibility: 'secret' });
    await share(mira, id);

    const hits = await bed.searchCompendium.execute({ scope: { viewerId: lyra }, query: 'Moorschreiter' });

    expect(hits).toEqual([]);
    await expect(
      bed.monsters.get.execute({ slug: `moorschreiter-${id.slice(0, 8)}`, scope: { viewerId: lyra } }),
    ).rejects.toThrow(CompendiumEntryNotFoundError);
  });

  it('Given unsinnige Werte, When die Kreatur angelegt wird, Then wird abgelehnt', async () => {
    const { mira, created } = await aTable();

    await expect(created(mira, {}, { hitPoints: 0 })).rejects.toThrow(InvalidHomebrewError);
  });
});

describe('Homebrew-Kreaturen im Kampf', () => {
  it('Given eine geheime Kreatur der SL, When sie in den Kampf kommt und danach geändert wird, Then behält der Kampf die alten Werte', async () => {
    const { bed, mira, campaignId, created } = await aTable();
    const { id, creatureId } = await created(mira, { visibility: 'secret' }, { hitPoints: 68 });
    const encounterId = await bed.createEncounter.execute({ actorId: mira, campaignId, name: 'Im Moor' });
    const change = { kind: 'addFoes', monsterId: creatureId, count: 1, initiative: null } as const;
    await bed.changeEncounter.execute({ actorId: mira, campaignId, encounterId, change });

    await bed.updateHomebrew.execute({ actorId: mira, id, content: aHomebrewCreature({}, { hitPoints: 5 }) });

    const { rows } = await bed.getSavedEncounter.execute({ actorId: mira, campaignId, encounterId });
    expect(rows.map((row) => row.kind === 'foe' && [row.name, row.monster.hitPoints])).toEqual([['Moorschreiter', 68]]);
  });

  it('Given eine Kreatur der SL, When sie nach Gegnern sucht, Then steht die Kreatur zur Wahl', async () => {
    const { bed, mira, campaignId, created } = await aTable();
    await created(mira, { visibility: 'secret' });

    const foes = await bed.searchFoes.execute({ actorId: mira, campaignId, query: 'Moor' });

    expect(foes.map(({ name }) => name)).toEqual(['Moorschreiter']);
  });
});

describe('Homebrew-Kreaturen als Gefährten', () => {
  it('Given ein Favorit, When die SL ihn nicht mehr teilt, Then behält ihn der Charakter und kann ihn rufen', async () => {
    const { bed, mira, lyra, campaignId, characterId, created, share, view } = await aTable();
    const { id, creatureId } = await created(mira);
    await share(mira, id);
    await bed.changeCompanions.execute({ actorId: lyra, characterId, change: { kind: 'favorite', creatureId } });

    await bed.unshareHomebrew.execute({ actorId: mira, id, campaignId });

    const change = { kind: 'call', creatureId, count: 1, bonded: false } as const;
    await bed.changeCompanions.execute({ actorId: lyra, characterId, change });
    const { character, companionRoster } = await view();
    expect([character.companions.map(({ name }) => name), companionRoster.forms[0]?.monster?.name]).toEqual([
      ['Moorschreiter'],
      'Moorschreiter',
    ]);
  });

  it('Given eine geheime Kreatur, When ein Mitspieler ihre Kennung favorisiert, Then wird abgelehnt', async () => {
    const { bed, mira, lyra, characterId, created, share } = await aTable();
    const { id, creatureId } = await created(mira, { visibility: 'secret' });
    await share(mira, id);

    await expect(
      bed.changeCompanions.execute({ actorId: lyra, characterId, change: { kind: 'favorite', creatureId } }),
    ).rejects.toThrow(CompendiumEntryNotFoundError);
  });
});

describe('An Zauber und Merkmale gebunden', () => {
  const cast = (spellId: string, creatureId?: string): StateChange => ({
    kind: 'castSpell',
    spellId,
    poolId: 'spellSlot:1',
    ...(creatureId === undefined ? {} : { summon: { creatureId, count: 1 } }),
  });

  it('Given an Vertrauten finden gebunden, When Elaria den Zauber öffnet, Then steht sie neben der Eule', async () => {
    const { mira, created, share, view } = await aTable();
    const { id } = await created(mira, { bindings: [{ kind: 'spell', name: 'Vertrauten finden' }] });
    await share(mira, id);

    const { spells } = await view();

    const entry = spells.entries.find(({ spell }) => spell?.id === FIND_FAMILIAR.id);
    expect(entry?.summons.map(({ name }) => name)).toEqual(['Eule', 'Moorschreiter']);
  });

  it('Given an einen Zauber ohne eigene Beschwörung gebunden, When er mit ihr gewirkt wird, Then ist sie da', async () => {
    const { lyra, created, change, view } = await aTable();
    const { creatureId } = await created(lyra, { bindings: [{ kind: 'spell', name: 'Moorlicht' }] });

    await change(cast(LIGHT.id, creatureId));

    expect((await view()).character.companions.map(({ name }) => name)).toEqual(['Moorschreiter']);
  });

  it('Given an ein Merkmal gebunden, When es ausgelöst wird, Then ist sie da', async () => {
    const { lyra, created, change, view } = await aTable();
    const { creatureId } = await created(lyra, { bindings: [{ kind: 'feature', name: 'Ruf des Moors' }] });
    const offered = (await view()).featureCreatures.map(({ name }) => name);

    await change({ kind: 'useFeature', featureId: CALL.id, summon: { creatureId, count: 1 } });

    expect([offered, (await view()).character.companions.map(({ name }) => name)]).toEqual([
      ['Moorschreiter'],
      ['Moorschreiter'],
    ]);
  });

  it('Given eine gebundene geheime Kreatur der SL, When Elaria sie rufen will, Then schlägt der Zauber sie nicht vor und lehnt ab', async () => {
    const { mira, created, share, change, view } = await aTable();
    const { id, creatureId } = await created(mira, {
      visibility: 'secret',
      bindings: [{ kind: 'spell', name: 'Vertrauten finden' }],
    });
    await share(mira, id);

    const entry = (await view()).spells.entries.find(({ spell }) => spell?.id === FIND_FAMILIAR.id);

    expect(entry?.summons.map(({ name }) => name)).toEqual(['Eule']);
    await expect(change(cast(FIND_FAMILIAR.id, creatureId))).rejects.toThrow(InvalidCastTargetsError);
  });
});
