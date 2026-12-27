import { CompanionError, NO_ENTRY_MECHANICS } from '@dnd/domain';
import { aFeature, aMonster, CHARACTER_CATALOG, CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CharacterNotFoundError, CompendiumEntryNotFoundError } from '../errors';
import type { CompanionChange } from './companionChange';

const WOLF = '2014:wolf';
const WOLF_2024 = '2024:wolf';

const CATALOG = {
  ...CHARACTER_CATALOG,
  monsters: [aMonster({ name: 'Wolf' }), aMonster({ name: 'Wolf', edition: '2024', source: 'srd521' })],
};

const favorite: CompanionChange = { kind: 'favorite', creatureId: WOLF };
const callTwo: CompanionChange = { kind: 'call', creatureId: WOLF, count: 2, bonded: false };

/** Ein Charakter (2014) nach den genannten Änderungen an seinen Gefährten */
async function aCharacterAfter(...changes: CompanionChange[]) {
  const characters = new CharacterTestbed(CATALOG);
  const lyra = characters.user('Lyra');
  const characterId = await characters.characterOf(lyra);
  const change = (next: CompanionChange) =>
    characters.changeCompanions.execute({ actorId: lyra, characterId, change: next });
  for (const next of changes) {
    await change(next);
  }
  const view = () => characters.getCharacter.execute({ actorId: lyra, characterId });
  const companions = async () => (await view()).character.companions;
  const favorites = async () => (await view()).companionRoster.forms.map(({ id }) => id);
  return { characters, characterId, lyra, change, companions, favorites, view };
}

describe('Favoriten sind die Liste', () => {
  it('Given ein Charakter, When er den Wolf favorisiert, Then steht der Wolf in der Liste', async () => {
    const { change, favorites } = await aCharacterAfter();

    await change(favorite);

    expect(await favorites()).toEqual([WOLF]);
  });

  it('Given ein Charakter, When er einen Wolf von 2024 favorisiert, Then wird abgelehnt', async () => {
    const { change } = await aCharacterAfter();

    await expect(change({ kind: 'favorite', creatureId: WOLF_2024 })).rejects.toThrow(CompendiumEntryNotFoundError);
  });

  it('Given ein Favorit, When er entfernt wird, Then ist die Liste leer', async () => {
    const { change, favorites } = await aCharacterAfter(favorite);

    await change({ kind: 'unfavorite', creatureId: WOLF });

    expect(await favorites()).toEqual([]);
  });

  it('Given ein gerufener Favorit, When er entfernt wird, Then ist auch das Wesen fort', async () => {
    const { change, companions } = await aCharacterAfter(favorite, callTwo);

    await change({ kind: 'unfavorite', creatureId: WOLF });

    expect(await companions()).toEqual([]);
  });
});

describe('Rufen und Wegschicken', () => {
  it('Given ein Favorit, When zwei gerufen werden, Then sind zwei nummerierte Wesen mit vollen TP da', async () => {
    const { change, companions } = await aCharacterAfter(favorite);

    await change(callTwo);

    expect((await companions()).map(({ name, hitPoints }) => [name, hitPoints.current])).toEqual([
      ['Wolf 1', 11],
      ['Wolf 2', 11],
    ]);
  });

  it('Given gerufene Wesen, When noch einmal gerufen wird, Then bleiben es dieselben', async () => {
    const { change, companions } = await aCharacterAfter(favorite, callTwo);

    await change({ kind: 'call', creatureId: WOLF, count: 1, bonded: false });

    expect(await companions()).toHaveLength(2);
  });

  it('Given gerufene Wesen, When sie weggeschickt werden, Then bleibt der Favorit in der Liste', async () => {
    const { change, companions, favorites } = await aCharacterAfter(favorite, callTwo);

    await change({ kind: 'dismiss', creatureId: WOLF });

    expect([await companions(), await favorites()]).toEqual([[], [WOLF]]);
  });

  it('Given ein fremder Charakter, When jemand ruft, Then wird abgelehnt', async () => {
    const { characters, characterId } = await aCharacterAfter();
    const mallory = characters.user('Mallory');

    const call = characters.changeCompanions.execute({ actorId: mallory, characterId, change: callTwo });

    await expect(call).rejects.toThrow(CharacterNotFoundError);
  });
});

describe('Bund eines Tiergefährten', () => {
  const callBonded: CompanionChange = { kind: 'call', creatureId: WOLF, count: 1, bonded: true };
  const bondFeature = aFeature({
    name: 'Bund',
    origin: 'Magier',
    characterClass: 'wizard',
    level: 1,
    effects: [{ target: 'companion', effect: { hitPointsPerLevel: 4 } }],
  });

  async function aBondedCharacter() {
    const characters = new CharacterTestbed({
      ...CATALOG,
      features: [...(CATALOG.features ?? []), bondFeature],
    });
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);
    const view = () => characters.getCharacter.execute({ actorId: lyra, characterId });
    const change = (next: CompanionChange) =>
      characters.changeCompanions.execute({ actorId: lyra, characterId, change: next });
    return { view, change };
  }

  it('Given das Merkmal, When die Liste entsteht, Then ist der Bund erlaubt', async () => {
    const { view } = await aBondedCharacter();

    expect((await view()).companionRoster.canBond).toBe(true);
  });

  it('Given das Merkmal, When ein Wolf mit Bund gerufen wird, Then bekommt er den Übungsbonus auf die RK', async () => {
    const { change, view } = await aBondedCharacter();
    const { armorClass } = aMonster({ name: 'Wolf' });

    await change(callBonded);

    expect((await view()).character.companions[0]?.creature.armorClass).toBe(armorClass + 2);
  });

  it('Given kein Merkmal, When ein Wolf mit Bund gerufen wird, Then wird abgelehnt', async () => {
    const { change } = await aCharacterAfter();

    await expect(change(callBonded)).rejects.toThrow(CompanionError);
  });
});

describe('Wesen, die mit ihrem Beschwörer wachsen', () => {
  const BEAST = aMonster({
    name: 'Nebelwolf',
    armorClass: 15,
    scaling: { characterClass: 'wizard', hitPoints: 5, hitPointsPerLevel: 5 },
  });
  const summoning = aFeature({
    name: 'Nebelruf',
    origin: 'Magier',
    characterClass: 'wizard',
    level: 1,
    mechanics: {
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'summon', creatures: ['Nebelwolf'], count: 1, exclusive: true }],
    },
  });

  async function aSummoner() {
    const characters = new CharacterTestbed({
      ...CATALOG,
      monsters: [BEAST],
      features: [...(CATALOG.features ?? []), summoning],
    });
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);
    const view = () => characters.getCharacter.execute({ actorId: lyra, characterId });
    return { characters, lyra, characterId, view };
  }

  it('Given ein Merkmal, das ruft, When es ausgelöst wird, Then hat das Wesen die TP nach Klassenstufe', async () => {
    const { characters, lyra, characterId, view } = await aSummoner();
    const { level } = (await view()).sheet ?? { level: 0 };

    await characters.changeState.execute({
      actorId: lyra,
      characterId,
      change: { kind: 'useFeature', featureId: summoning.id, summon: { creatureId: BEAST.id, count: 1 } },
    });

    expect((await view()).character.companions[0]?.hitPoints.maximum).toBe(5 + 5 * level);
  });

  it('Given ein Favorit, When er von Hand gerufen wird, Then wächst er genauso', async () => {
    const { characters, lyra, characterId, view } = await aSummoner();
    const { level } = (await view()).sheet ?? { level: 0 };

    await characters.changeCompanions.execute({
      actorId: lyra,
      characterId,
      change: { kind: 'call', creatureId: BEAST.id, count: 1, bonded: false },
    });

    expect((await view()).character.companions[0]?.hitPoints.maximum).toBe(5 + 5 * level);
  });
});

describe('Trefferpunkte der Gefährten', () => {
  it('Given ein gerufener Wolf, When er Schaden nimmt, Then sinken seine TP', async () => {
    const { change, companions } = await aCharacterAfter(favorite, {
      kind: 'call',
      creatureId: WOLF,
      count: 1,
      bonded: false,
    });
    const companionId = (await companions())[0]?.id ?? '';

    await change({ kind: 'damage', companionId, amount: 4 });

    expect((await companions())[0]?.hitPoints.current).toBe(7);
  });
});

describe('Wirkung auf einem Wesen beenden', () => {
  const blessing = { name: 'Segnen', source: 'spell', changes: [], duration: { kind: 'untilRemoved' } } as const;

  async function aWolfWithBlessing() {
    const characters = new CharacterTestbed(CATALOG);
    const lyra = characters.user('Lyra');
    const characterId = await characters.characterOf(lyra);
    const change = (next: CompanionChange) =>
      characters.changeCompanions.execute({ actorId: lyra, characterId, change: next });
    await change(favorite);
    await change({ kind: 'call', creatureId: WOLF, count: 1, bonded: false });
    const wolf = () =>
      characters.getCharacter.execute({ actorId: lyra, characterId }).then((view) => view.character.companions[0]);
    await characters.seedCompanionEffect(characterId, { ...blessing, id: 'segen' });
    return { change, wolf, companionId: (await wolf())?.id ?? '' };
  }

  it('Given ein gesegneter Wolf, When der Besitzer die Wirkung beendet, Then ist sie weg', async () => {
    const { change, wolf, companionId } = await aWolfWithBlessing();

    await change({ kind: 'endEffect', companionId, effectId: 'segen' });

    expect((await wolf())?.effects).toEqual([]);
  });

  it('Given ein unbekanntes Wesen, When eine Wirkung beendet werden soll, Then wird abgelehnt', async () => {
    const { change } = await aWolfWithBlessing();

    await expect(change({ kind: 'endEffect', companionId: 'fremd', effectId: 'segen' })).rejects.toThrow(
      CompanionError,
    );
  });
});
