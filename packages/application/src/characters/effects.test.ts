import { type CharacterId, type Effect, InvalidCastTargetsError, NO_ENTRY_MECHANICS, type UserId } from '@dnd/domain';
import { aMonster, aSpell, CHARACTER_CATALOG, CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CharacterNotFoundError } from '../errors';
import type { EncounterChange } from '../encounters/encounterChange';
import type { SpellChange } from './spellChange';
import type { StateChange } from './stateChange';

const DETECT_MAGIC = '2014:magie-entdecken';
const BLESS = aSpell({
  name: 'Segnen',
  level: 1,
  concentration: true,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [
      {
        kind: 'effect',
        targets: { allies: 3, perSlotAbove: 1 },
        duration: { concentration: true, rounds: 10 },
        changes: [{ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' }],
      },
    ],
  },
});

const WOLF = aMonster({ name: 'Wolf' });

const learn = (spellId: string): SpellChange => ({ kind: 'learn', spellId, className: 'Magier' });
const prepare = (spellId: string): SpellChange => ({
  kind: 'setPrepared',
  spellId,
  className: 'Magier',
  prepared: true,
});

const blessing = (overrides: Partial<Effect> = {}): Omit<Effect, 'id'> => ({
  name: 'Segnen',
  source: 'spell',
  changes: [],
  duration: { kind: 'untilRemoved' },
  ...overrides,
});

/** Mira leitet. Lyra spielt die Magierin Elaria, Morn spielt Marik; beide sind im selben Abenteuer. */
async function aParty() {
  const bed = new CharacterTestbed({
    ...CHARACTER_CATALOG,
    spells: [...(CHARACTER_CATALOG.spells ?? []), BLESS],
    monsters: [WOLF],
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
  for (const change of [learn(DETECT_MAGIC), learn(BLESS.id), prepare(BLESS.id)]) {
    await bed.changeSpells.execute({ actorId: lyra, characterId: elaria, change });
  }
  const changeElaria = (change: StateChange) => bed.changeState.execute({ actorId: lyra, characterId: elaria, change });
  const changeMarik = (change: StateChange) => bed.changeState.execute({ actorId: morn, characterId: marik, change });
  const effectsOf = async (actorId: typeof lyra, characterId: typeof elaria) =>
    (await bed.getCharacter.execute({ actorId, characterId })).character.state.effects;
  const callWolf = async (actorId: UserId, characterId: CharacterId) => {
    await bed.changeCompanions.execute({ actorId, characterId, change: { kind: 'favorite', creatureId: WOLF.id } });
    await bed.changeCompanions.execute({
      actorId,
      characterId,
      change: { kind: 'call', creatureId: WOLF.id, count: 1, bonded: false },
    });
    const { character } = await bed.getCharacter.execute({ actorId, characterId });
    return character.companions[0]?.id ?? '';
  };
  const wolfEffectsOf = async (actorId: UserId, characterId: CharacterId) =>
    (await bed.getCharacter.execute({ actorId, characterId })).character.companions[0]?.effects ?? [];
  return {
    bed,
    mira,
    lyra,
    morn,
    campaignId,
    callWolf,
    wolfEffectsOf,
    elaria,
    marik,
    changeElaria,
    changeMarik,
    elariasEffects: () => effectsOf(lyra, elaria),
    mariksEffects: () => effectsOf(morn, marik),
  };
}

/** Elaria konzentriert sich und trägt ihre gebundene Wirkung; Marik trägt dieselbe und eine eigene. */
async function aPartyUnderConcentration() {
  const party = await aParty();
  const bound = blessing({ concentrationOf: party.elaria });
  await party.changeElaria({ kind: 'castSpell', spellId: DETECT_MAGIC, poolId: null });
  await party.changeElaria({ kind: 'applyEffect', effect: bound });
  await party.changeMarik({ kind: 'applyEffect', effect: bound });
  await party.changeMarik({ kind: 'applyEffect', effect: blessing({ name: 'Rüstung' }) });
  return party;
}

const namesOf = (effects: readonly Effect[]) => effects.map(({ name }) => name);

describe('Wirkungen setzen und beenden', () => {
  it('Given einen Charakter, When eine Wirkung gesetzt wird, Then steht sie mit Wirker auf dem Bogen', async () => {
    const { changeElaria, elariasEffects } = await aParty();

    await changeElaria({ kind: 'applyEffect', effect: blessing({ casterName: 'Elaria' }) });

    expect((await elariasEffects()).map(({ name, casterName }) => [name, casterName])).toEqual([['Segnen', 'Elaria']]);
  });

  it('Given zwei gleiche Wirkungen, When beide gesetzt werden, Then haben sie verschiedene Kennungen', async () => {
    const { changeElaria, elariasEffects } = await aParty();
    await changeElaria({ kind: 'applyEffect', effect: blessing() });

    await changeElaria({ kind: 'applyEffect', effect: blessing() });

    expect(new Set((await elariasEffects()).map(({ id }) => id)).size).toBe(2);
  });

  it('Given zwei Wirkungen, When eine beendet wird, Then bleibt die andere', async () => {
    const { changeElaria, elariasEffects } = await aParty();
    await changeElaria({ kind: 'applyEffect', effect: blessing() });
    await changeElaria({ kind: 'applyEffect', effect: blessing({ name: 'Rüstung' }) });
    const [first] = await elariasEffects();

    await changeElaria({ kind: 'endEffect', effectId: first?.id ?? '' });

    expect(namesOf(await elariasEffects())).toEqual(['Rüstung']);
  });

  it('Given einen fremden Charakter, When jemand darauf eine Wirkung setzt, Then wird das abgelehnt', async () => {
    const { bed, lyra, marik } = await aParty();

    await expect(
      bed.changeState.execute({
        actorId: lyra,
        characterId: marik,
        change: { kind: 'applyEffect', effect: blessing() },
      }),
    ).rejects.toThrow(CharacterNotFoundError);
  });
});

describe('Ende der Konzentration', () => {
  it('Given gebundene Wirkungen, When Elaria die Konzentration beendet, Then enden sie bei allen Zielen', async () => {
    const { changeElaria, elariasEffects, mariksEffects } = await aPartyUnderConcentration();

    await changeElaria({ kind: 'endConcentration' });

    expect([namesOf(await elariasEffects()), namesOf(await mariksEffects())]).toEqual([[], ['Rüstung']]);
  });

  it('Given gebundene Wirkungen bei Marik, When die Konzentration endet, Then lädt sein Bogen neu', async () => {
    const { bed, campaignId, changeElaria } = await aPartyUnderConcentration();
    const before = await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] });

    await changeElaria({ kind: 'endConcentration' });

    expect(await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] })).toBeGreaterThan(before);
  });

  it('Given gebundene Wirkungen, When ein anderer Konzentrationszauber sie ablöst, Then enden sie', async () => {
    const { changeElaria, mariksEffects } = await aPartyUnderConcentration();

    await changeElaria({ kind: 'castSpell', spellId: BLESS.id, poolId: 'spellSlot:1' });

    expect(namesOf(await mariksEffects())).toEqual(['Rüstung']);
  });

  it('Given gebundene Wirkungen, When Elaria auf 0 TP fällt, Then enden sie', async () => {
    const { changeElaria, mariksEffects } = await aPartyUnderConcentration();

    await changeElaria({ kind: 'damage', amount: 100 });

    expect(namesOf(await mariksEffects())).toEqual(['Rüstung']);
  });

  it('Given gebundene Wirkungen, When Elaria nur Schaden nimmt, Then bleiben sie', async () => {
    const { changeElaria, mariksEffects } = await aPartyUnderConcentration();

    await changeElaria({ kind: 'damage', amount: 1 });

    expect(namesOf(await mariksEffects())).toEqual(['Segnen', 'Rüstung']);
  });

  it('Given ein Ziel beendet seine Wirkung, When Elaria sich weiter konzentriert, Then behält sie ihre', async () => {
    const { changeMarik, elariasEffects, mariksEffects } = await aPartyUnderConcentration();
    const [bound] = await mariksEffects();

    await changeMarik({ kind: 'endEffect', effectId: bound?.id ?? '' });

    expect(namesOf(await elariasEffects())).toEqual(['Segnen']);
  });
});

describe('Wirken mit Ziel', () => {
  const blessOn = (...targetIds: string[]): StateChange => ({
    kind: 'castSpell',
    spellId: BLESS.id,
    poolId: 'spellSlot:1',
    targetIds,
  });

  it('Given Segnen, When Elaria es auf sich wirkt, Then trägt sie die Wirkung und konzentriert sich', async () => {
    const { bed, lyra, elaria, changeElaria, elariasEffects } = await aParty();

    await changeElaria(blessOn(elaria));

    const { character } = await bed.getCharacter.execute({ actorId: lyra, characterId: elaria });
    expect([
      character.state.concentratingOn,
      (await elariasEffects()).map(({ name, casterName, concentrationOf }) => [name, casterName, concentrationOf]),
    ]).toEqual(['Segnen', [['Segnen', 'Elaria', elaria]]]);
  });

  it('Given Segnen ohne gewähltes Ziel, When es gewirkt wird, Then konzentriert sie sich ohne Wirkung', async () => {
    const { changeElaria, elariasEffects } = await aParty();

    await changeElaria(blessOn());

    expect(await elariasEffects()).toEqual([]);
  });

  it('Given Segnen liegt schon auf Elaria, When sie es neu wirkt, Then liegt es nur einmal auf ihr', async () => {
    const { elaria, changeElaria, elariasEffects } = await aParty();
    await changeElaria(blessOn(elaria));

    await changeElaria(blessOn(elaria));

    expect(namesOf(await elariasEffects())).toEqual(['Segnen']);
  });

  it('Given eine andere gebundene Wirkung, When Elaria Segnen wirkt, Then bleibt nur Segnen', async () => {
    const { elaria, changeElaria, elariasEffects } = await aPartyUnderConcentration();

    await changeElaria(blessOn(elaria));

    expect(namesOf(await elariasEffects())).toHaveLength(1);
  });

  it('Given Segnen liegt auch auf Marik, When Elaria es neu wirkt, Then verliert er die alte Wirkung', async () => {
    const { elaria, changeElaria, changeMarik, mariksEffects } = await aParty();
    await changeElaria(blessOn(elaria));
    await changeMarik({ kind: 'applyEffect', effect: blessing({ concentrationOf: elaria }) });

    await changeElaria(blessOn(elaria));

    expect(await mariksEffects()).toEqual([]);
  });

  it('Given ein Ziel außerhalb des Abenteuers, When Elaria darauf wirkt, Then wird abgelehnt und kein Platz verbraucht', async () => {
    const { bed, lyra, morn, elaria, changeElaria } = await aParty();
    const stranger = await bed.characterOf(morn, 'Fremd');

    await expect(changeElaria(blessOn(stranger))).rejects.toThrow(InvalidCastTargetsError);

    const { sheet } = await bed.getCharacter.execute({ actorId: lyra, characterId: elaria });
    expect(sheet?.resources.find(({ pool }) => pool.id === 'spellSlot:1')?.remaining).toBe(2);
  });

  it('Given dasselbe Ziel doppelt, When gewirkt wird, Then wird abgelehnt', async () => {
    const { elaria, changeElaria } = await aParty();

    await expect(changeElaria(blessOn(elaria, elaria))).rejects.toThrow(InvalidCastTargetsError);
  });

  it('Given ein Zauber ohne Ziele, When ein Ziel mitkommt, Then wird abgelehnt', async () => {
    const { elaria, changeElaria } = await aParty();

    await expect(
      changeElaria({ kind: 'castSpell', spellId: DETECT_MAGIC, poolId: null, targetIds: [elaria] }),
    ).rejects.toThrow(InvalidCastTargetsError);
  });

  it('Given vier Ziele bei drei erlaubten, When gewirkt wird, Then wird abgelehnt', async () => {
    const { lyra, morn, elaria, marik, callWolf, changeElaria } = await aParty();
    const ownWolf = await callWolf(lyra, elaria);
    const mariksWolf = await callWolf(morn, marik);

    await expect(changeElaria(blessOn(elaria, marik, ownWolf, mariksWolf))).rejects.toThrow(InvalidCastTargetsError);
  });
});

describe('Wirken auf andere', () => {
  const blessOn = (...targetIds: string[]): StateChange => ({
    kind: 'castSpell',
    spellId: BLESS.id,
    poolId: 'spellSlot:1',
    targetIds,
  });

  it('Given Marik im Abenteuer, When Elaria Segnen auf ihn wirkt, Then trägt er es und sie nicht', async () => {
    const { elaria, marik, changeElaria, elariasEffects, mariksEffects } = await aParty();

    await changeElaria(blessOn(marik));

    expect([
      await elariasEffects(),
      (await mariksEffects()).map(({ casterName, concentrationOf }) => [casterName, concentrationOf]),
    ]).toEqual([[], [['Elaria', elaria]]]);
  });

  it('Given beide als Ziel, When Elaria wirkt, Then haben beide ihre eigene Kennung', async () => {
    const { elaria, marik, changeElaria, elariasEffects, mariksEffects } = await aParty();

    await changeElaria(blessOn(elaria, marik));

    expect((await elariasEffects())[0]?.id).not.toBe((await mariksEffects())[0]?.id);
  });

  it('Given Mariks Wolf als Ziel, When Elaria wirkt, Then trägt nur der Wolf die Wirkung', async () => {
    const { morn, marik, callWolf, wolfEffectsOf, changeElaria, mariksEffects } = await aParty();
    const wolf = await callWolf(morn, marik);

    await changeElaria(blessOn(wolf));

    expect([namesOf(await wolfEffectsOf(morn, marik)), await mariksEffects()]).toEqual([['Segnen'], []]);
  });

  it('Given der eigene Wolf als Ziel, When Elaria wirkt, Then trägt er die Wirkung', async () => {
    const { lyra, elaria, callWolf, wolfEffectsOf, changeElaria } = await aParty();
    const wolf = await callWolf(lyra, elaria);

    await changeElaria(blessOn(wolf));

    expect(namesOf(await wolfEffectsOf(lyra, elaria))).toEqual(['Segnen']);
  });

  it('Given Segnen auf Marik und Wölfen, When die Konzentration endet, Then enden alle', async () => {
    const { lyra, morn, elaria, marik, callWolf, wolfEffectsOf, changeElaria, mariksEffects } = await aParty();
    const ownWolf = await callWolf(lyra, elaria);
    const mariksWolf = await callWolf(morn, marik);
    await changeElaria(blessOn(marik, ownWolf, mariksWolf));

    await changeElaria({ kind: 'endConcentration' });

    expect([await mariksEffects(), await wolfEffectsOf(lyra, elaria), await wolfEffectsOf(morn, marik)]).toEqual([
      [],
      [],
      [],
    ]);
  });

  it('Given Segnen auf Marik, When Elaria es neu auf ihn wirkt, Then liegt es nur einmal auf ihm', async () => {
    const { marik, changeElaria, mariksEffects } = await aParty();
    await changeElaria(blessOn(marik));

    await changeElaria(blessOn(marik));

    expect(namesOf(await mariksEffects())).toEqual(['Segnen']);
  });

  it('Given Segnen auf Marik, When er es beendet, Then behält Elaria ihres', async () => {
    const { elaria, marik, changeElaria, changeMarik, elariasEffects, mariksEffects } = await aParty();
    await changeElaria(blessOn(elaria, marik));
    const [own] = await mariksEffects();

    await changeMarik({ kind: 'endEffect', effectId: own?.id ?? '' });

    expect([namesOf(await elariasEffects()), await mariksEffects()]).toEqual([['Segnen'], []]);
  });

  it('Given Segnen auf Marik, When gewirkt wird, Then lädt sein Bogen neu', async () => {
    const { bed, campaignId, marik, changeElaria } = await aParty();
    const before = await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] });

    await changeElaria(blessOn(marik));

    expect(await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] })).toBeGreaterThan(before);
  });

  it('Given nur auf sich selbst, When gewirkt wird, Then bleibt das Abenteuer still', async () => {
    const { bed, campaignId, elaria, changeElaria } = await aParty();
    const before = await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] });

    await changeElaria(blessOn(elaria));

    expect(await bed.latestCampaignEvent.execute({ campaignIds: [campaignId] })).toBe(before);
  });
});

describe('Wirkungen auf Wesen im Kampf', () => {
  /** Elaria und Marik gegen einen Wolf; Elaria beginnt. Mariks Wolf trägt Segnen. */
  async function aFightWithBlessedWolf() {
    const party = await aParty();
    const { bed, mira, lyra, morn, campaignId, elaria, marik, callWolf, changeElaria } = party;
    const wolf = await callWolf(morn, marik);
    const encounterId = await bed.createEncounter.execute({ actorId: mira, campaignId, name: 'Hinterhalt' });
    const edit = (change: EncounterChange) =>
      bed.changeEncounter.execute({ actorId: mira, campaignId, encounterId, change });
    await edit({ kind: 'addFoes', monsterId: WOLF.id, count: 1, initiative: 1 });
    await bed.recallEncounter.execute({ actorId: mira, campaignId, encounterId });
    const liveId = (await bed.getEncounter.execute({ actorId: mira, campaignId }))?.id ?? encounterId;
    const change = (next: EncounterChange) =>
      bed.changeEncounter.execute({ actorId: mira, campaignId, encounterId: liveId, change: next });
    await change({ kind: 'requestInitiative' });
    await bed.enterInitiative.execute({ actorId: lyra, characterId: elaria, initiative: 20 });
    await bed.enterInitiative.execute({ actorId: morn, characterId: marik, initiative: 10 });
    await change({ kind: 'start' });
    await changeElaria({ kind: 'castSpell', spellId: BLESS.id, poolId: 'spellSlot:1', targetIds: [wolf] });
    return { ...party, change };
  }

  it('Given Segnen auf einem Wesen, When Elarias Zug wieder beginnt, Then läuft es eine Runde kürzer', async () => {
    const { morn, marik, wolfEffectsOf, change } = await aFightWithBlessedWolf();
    await change({ kind: 'next' });
    await change({ kind: 'next' });

    await change({ kind: 'next' });

    expect((await wolfEffectsOf(morn, marik)).map(({ duration }) => duration)).toMatchObject([{ remaining: 9 }]);
  });

  it('Given ein laufender Kampf, When Elaria auf ein Ziel wirkt, Then steht es im Verlauf der SL', async () => {
    const { bed, mira, campaignId } = await aFightWithBlessedWolf();

    const encounter = await bed.getEncounter.execute({ actorId: mira, campaignId });

    expect(encounter?.log[0]).toEqual({ kind: 'effectCast', round: 1, name: 'Elaria', spell: 'Segnen' });
  });
});
