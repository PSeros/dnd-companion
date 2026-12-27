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
const OWL = aMonster({ name: 'Eule' });
const BEAR = aMonster({ name: 'Bär' });
const CURE_WOUNDS = aSpell({
  name: 'Wunden heilen',
  level: 1,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [{ kind: 'heal', targets: { allies: 1, perSlotAbove: 0 }, amount: 'entered' }],
  },
});
const FIND_FAMILIAR = aSpell({
  name: 'Vertrauten finden',
  level: 1,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [{ kind: 'summon', creatures: ['Eule', 'Wolf'], count: 1, exclusive: true }],
  },
});
const SUMMON_NON_EXCLUSIVE = aSpell({
  name: 'Tiere rufen',
  level: 1,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [{ kind: 'summon', creatures: ['Eule', 'Wolf'], count: 1, exclusive: false }],
  },
});
const SUMMON_SWARM = aSpell({
  name: 'Schwarm rufen',
  level: 1,
  concentration: true,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [{ kind: 'summon', creatures: ['Eule', 'Wolf'], count: 2, exclusive: false }],
  },
});

const SHIELD = aSpell({
  name: 'Schild',
  level: 1,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [
      {
        kind: 'effect',
        targets: { allies: 1, perSlotAbove: 0, self: true },
        duration: { concentration: false, rounds: 1 },
        changes: [{ kind: 'stat', stat: 'armorClass', operation: 'add', value: 5 }],
      },
    ],
  },
});
const PROTECTION_FROM_ENERGY = aSpell({
  name: 'Schutz vor Energie',
  level: 1,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [
      {
        kind: 'effect',
        targets: { allies: 1, perSlotAbove: 0 },
        duration: { concentration: false, rounds: null },
        changes: [],
        variants: [
          { name: 'Feuer', changes: [{ kind: 'damageDefense', defense: 'resistance', damageType: 'fire' }] },
          { name: 'Kälte', changes: [{ kind: 'damageDefense', defense: 'resistance', damageType: 'cold' }] },
        ],
      },
    ],
  },
});
const LESSER_RESTORATION = aSpell({
  name: 'Schwache Genesung',
  level: 1,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [
      {
        kind: 'removeConditions',
        targets: { allies: 1, perSlotAbove: 0 },
        conditions: ['blinded', 'poisoned'],
        pick: 'one',
      },
    ],
  },
});
const FALSE_LIFE = aSpell({
  name: 'Falsches Leben',
  level: 1,
  classes: ['wizard'],
  mechanics: {
    ...NO_ENTRY_MECHANICS,
    actions: [
      { kind: 'temporaryHitPoints', targets: { allies: 1, perSlotAbove: 0, self: true }, amount: 'entered' },
      {
        kind: 'effect',
        targets: { allies: 1, perSlotAbove: 0, self: true },
        duration: { concentration: false, rounds: null, whileTemporaryHitPoints: true },
        changes: [],
      },
    ],
  },
});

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
    spells: [
      ...(CHARACTER_CATALOG.spells ?? []),
      BLESS,
      CURE_WOUNDS,
      FIND_FAMILIAR,
      SUMMON_SWARM,
      SUMMON_NON_EXCLUSIVE,
      SHIELD,
      PROTECTION_FROM_ENERGY,
      LESSER_RESTORATION,
      FALSE_LIFE,
    ],
    monsters: [WOLF, OWL, BEAR],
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
  const known = [
    BLESS,
    CURE_WOUNDS,
    FIND_FAMILIAR,
    SUMMON_SWARM,
    SHIELD,
    PROTECTION_FROM_ENERGY,
    LESSER_RESTORATION,
    FALSE_LIFE,
  ].flatMap(({ id }) => [learn(id), prepare(id)]);
  for (const change of [learn(DETECT_MAGIC), learn(SUMMON_NON_EXCLUSIVE.id), ...known]) {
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

describe('Inspiration', () => {
  const inspirationOf = async ({ bed, lyra, elaria }: Awaited<ReturnType<typeof aParty>>) =>
    (await bed.getCharacter.execute({ actorId: lyra, characterId: elaria })).character.state.inspiration;

  it('Given keine Inspiration, When der Spieler sie bekommt, Then steht sie auf dem Bogen', async () => {
    const party = await aParty();

    await party.changeElaria({ kind: 'inspiration', active: true });

    expect(await inspirationOf(party)).toBe(true);
  });

  it('Given Inspiration, When der Spieler sie ausgibt, Then ist sie weg', async () => {
    const party = await aParty();
    await party.changeElaria({ kind: 'inspiration', active: true });

    await party.changeElaria({ kind: 'inspiration', active: false });

    expect(await inspirationOf(party)).toBe(false);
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

  it('Given Segnen auf einem Wesen, When die SL den Kampf sieht, Then steht es in der Zeile des Wesens', async () => {
    const { bed, mira, campaignId } = await aFightWithBlessedWolf();

    const encounter = await bed.getEncounter.execute({ actorId: mira, campaignId });

    const companions = encounter?.rows.flatMap((row) => (row.kind === 'hero' ? row.companions : []));
    expect(companions?.flatMap(({ effects }) => effects.map(({ name }) => name))).toEqual(['Segnen']);
  });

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

describe('Heilen mit einem Zauber', () => {
  const cureOn = (amount: number | undefined, ...targetIds: string[]): StateChange => ({
    kind: 'castSpell',
    spellId: CURE_WOUNDS.id,
    poolId: 'spellSlot:1',
    targetIds,
    ...(amount === undefined ? {} : { healing: amount }),
  });

  async function aWoundedParty() {
    const party = await aParty();
    await party.changeMarik({ kind: 'damage', amount: 5 });
    const hitPointsOfMarik = async () =>
      (await party.bed.getCharacter.execute({ actorId: party.morn, characterId: party.marik })).character.state
        .hitPoints;
    return { ...party, hitPointsOfMarik };
  }

  it('Given Marik ist verletzt, When Elaria ihn heilt, Then steigen seine TP um den Betrag', async () => {
    const { marik, changeElaria, hitPointsOfMarik } = await aWoundedParty();

    await changeElaria(cureOn(3, marik));

    expect(await hitPointsOfMarik()).toBe(5);
  });

  it('Given ein großer Betrag, When Elaria heilt, Then endet es beim Maximum', async () => {
    const { marik, changeElaria, hitPointsOfMarik } = await aWoundedParty();

    await changeElaria(cureOn(50, marik));

    expect(await hitPointsOfMarik()).toBe(7);
  });

  it('Given Heilung wirkt sofort, When sie erfolgt ist, Then bleibt keine Wirkung auf dem Bogen', async () => {
    const { marik, changeElaria, mariksEffects } = await aWoundedParty();

    await changeElaria(cureOn(3, marik));

    expect(await mariksEffects()).toEqual([]);
  });

  it('Given ein Wesen ist Ziel, When geheilt wird, Then steigen dessen TP', async () => {
    const { bed, morn, marik, callWolf, changeElaria } = await aWoundedParty();
    const wolf = await callWolf(morn, marik);
    await bed.changeCompanions.execute({
      actorId: morn,
      characterId: marik,
      change: { kind: 'damage', companionId: wolf, amount: 4 },
    });

    await changeElaria(cureOn(3, wolf));

    const { character } = await bed.getCharacter.execute({ actorId: morn, characterId: marik });
    expect(character.companions[0]?.hitPoints.current).toBe(WOLF.hitPoints - 1);
  });

  it('Given ein Ziel, aber kein Betrag, When gewirkt wird, Then wird abgelehnt', async () => {
    const { marik, changeElaria } = await aWoundedParty();

    await expect(changeElaria(cureOn(undefined, marik))).rejects.toThrow(InvalidCastTargetsError);
  });

  it('Given zwei Ziele bei einem erlaubten, When gewirkt wird, Then wird abgelehnt', async () => {
    const { elaria, marik, changeElaria } = await aWoundedParty();

    await expect(changeElaria(cureOn(3, elaria, marik))).rejects.toThrow(InvalidCastTargetsError);
  });
});

describe('Beschwören mit einem Zauber', () => {
  const summon = (spell: typeof FIND_FAMILIAR, creatureId: string, count = 1): StateChange => ({
    kind: 'castSpell',
    spellId: spell.id,
    poolId: 'spellSlot:1',
    summon: { creatureId, count },
  });

  async function companionsOf({ bed, lyra, elaria }: Awaited<ReturnType<typeof aParty>>) {
    const view = await bed.getCharacter.execute({ actorId: lyra, characterId: elaria });
    return {
      names: view.character.companions.map(({ name }) => name),
      favorites: view.character.favoriteCreatureIds,
    };
  }

  it('Given Vertrauten finden, When die Eule gewählt wird, Then steht sie da und ist Favorit', async () => {
    const party = await aParty();

    await party.changeElaria(summon(FIND_FAMILIAR, OWL.id));

    expect(await companionsOf(party)).toEqual({ names: ['Eule'], favorites: [OWL.id] });
  });

  it('Given ein Vertrauter, When der Zauber mit einer anderen Kreatur neu gewirkt wird, Then gibt es nur den neuen', async () => {
    const party = await aParty();
    await party.changeElaria(summon(FIND_FAMILIAR, OWL.id));

    await party.changeElaria(summon(FIND_FAMILIAR, WOLF.id));

    expect((await companionsOf(party)).names).toEqual(['Wolf']);
  });

  it('Given ein Wesen von Hand gerufen, When der Vertraute gewirkt wird, Then bleibt es', async () => {
    const party = await aParty();
    await party.callWolf(party.lyra, party.elaria);

    await party.changeElaria(summon(FIND_FAMILIAR, OWL.id));

    expect((await companionsOf(party)).names).toEqual(['Wolf', 'Eule']);
  });

  it('Given ein Zauber ohne Ausschluss, When er zwei Kreaturen ruft, Then bleiben beide', async () => {
    const party = await aParty();
    await party.changeElaria(summon(SUMMON_NON_EXCLUSIVE, OWL.id));

    await party.changeElaria(summon(SUMMON_NON_EXCLUSIVE, WOLF.id));

    expect((await companionsOf(party)).names).toEqual(['Eule', 'Wolf']);
  });

  it('Given mehrere erlaubt, When zwei gewählt werden, Then stehen zwei da', async () => {
    const party = await aParty();

    await party.changeElaria(summon(SUMMON_SWARM, WOLF.id, 2));

    expect((await companionsOf(party)).names).toEqual(['Wolf 1', 'Wolf 2']);
  });

  it('Given eine Kreatur außerhalb der Liste, When sie gewählt wird, Then wird abgelehnt', async () => {
    const party = await aParty();

    await expect(party.changeElaria(summon(FIND_FAMILIAR, BEAR.id))).rejects.toThrow(InvalidCastTargetsError);
  });

  it('Given zu viele Wesen, When sie gewählt werden, Then wird abgelehnt', async () => {
    const party = await aParty();

    await expect(party.changeElaria(summon(FIND_FAMILIAR, OWL.id, 2))).rejects.toThrow(InvalidCastTargetsError);
  });

  it('Given ein Zauber ohne Beschwörung, When ein Wesen mitkommt, Then wird abgelehnt', async () => {
    const party = await aParty();

    await expect(
      party.changeElaria({
        kind: 'castSpell',
        spellId: BLESS.id,
        poolId: 'spellSlot:1',
        summon: { creatureId: OWL.id, count: 1 },
      }),
    ).rejects.toThrow(InvalidCastTargetsError);
  });

  it('Given ein Wesen aus einem Konzentrationszauber, When die Konzentration endet, Then verschwindet es', async () => {
    const party = await aParty();
    await party.changeElaria(summon(SUMMON_SWARM, WOLF.id));

    await party.changeElaria({ kind: 'endConcentration' });

    expect((await companionsOf(party)).names).toEqual([]);
  });

  it('Given ein Vertrauter ohne Konzentration, When eine andere Konzentration endet, Then bleibt er', async () => {
    const party = await aParty();
    await party.changeElaria(summon(FIND_FAMILIAR, OWL.id));
    await party.changeElaria({ kind: 'castSpell', spellId: DETECT_MAGIC, poolId: null });

    await party.changeElaria({ kind: 'endConcentration' });

    expect((await companionsOf(party)).names).toEqual(['Eule']);
  });

  it('Given ein Wesen aus einem Konzentrationszauber, When der Zauber neu gewirkt wird, Then steht nur das neue da', async () => {
    const party = await aParty();
    await party.changeElaria(summon(SUMMON_SWARM, WOLF.id));

    await party.changeElaria(summon(SUMMON_SWARM, OWL.id));

    expect((await companionsOf(party)).names).toEqual(['Eule']);
  });
});

describe('Wirken mit Reichweite Selbst', () => {
  const shieldOn = (...targetIds: string[]): StateChange => ({
    kind: 'castSpell',
    spellId: SHIELD.id,
    poolId: 'spellSlot:1',
    targetIds,
  });

  it('Given Schild, When Elaria es auf sich wirkt, Then trägt sie es eine Runde', async () => {
    const { elaria, changeElaria, elariasEffects } = await aParty();

    await changeElaria(shieldOn(elaria));

    expect((await elariasEffects()).map(({ name, duration }) => [name, duration.kind])).toEqual([['Schild', 'rounds']]);
  });

  it('Given Schild, When Elaria es auf Marik wirkt, Then wird abgelehnt', async () => {
    const { marik, changeElaria } = await aParty();

    await expect(changeElaria(shieldOn(marik))).rejects.toThrow(InvalidCastTargetsError);
  });
});

describe('Wirken mit Wahl', () => {
  const protectionOn = (variant: string | undefined, ...targetIds: string[]): StateChange => ({
    kind: 'castSpell',
    spellId: PROTECTION_FROM_ENERGY.id,
    poolId: 'spellSlot:1',
    targetIds,
    ...(variant === undefined ? {} : { variant }),
  });

  it('Given Schutz vor Energie mit Kälte, When Elaria es auf Marik wirkt, Then trägt er Resistenz gegen Kälte', async () => {
    const { marik, changeElaria, mariksEffects } = await aParty();

    await changeElaria(protectionOn('Kälte', marik));

    expect((await mariksEffects()).map(({ name, changes }) => [name, changes])).toEqual([
      ['Schutz vor Energie (Kälte)', [{ kind: 'damageDefense', defense: 'resistance', damageType: 'cold' }]],
    ]);
  });

  it('Given Schutz vor Energie ohne Wahl, When auf ein Ziel gewirkt wird, Then wird abgelehnt', async () => {
    const { marik, changeElaria } = await aParty();

    await expect(changeElaria(protectionOn(undefined, marik))).rejects.toThrow(InvalidCastTargetsError);
  });
});

describe('Zustände beenden mit einem Zauber', () => {
  const restorationOn = (condition: 'poisoned' | 'charmed', ...targetIds: string[]): StateChange => ({
    kind: 'castSpell',
    spellId: LESSER_RESTORATION.id,
    poolId: 'spellSlot:1',
    targetIds,
    condition,
  });

  it('Given Marik ist vergiftet und geblendet, When Elaria Vergiftet beendet, Then bleibt er nur geblendet', async () => {
    const { marik, changeElaria, changeMarik, mariksEffects } = await aParty();
    await changeMarik({ kind: 'addCondition', condition: 'poisoned' });
    await changeMarik({ kind: 'addCondition', condition: 'blinded' });

    await changeElaria(restorationOn('poisoned', marik));

    expect((await mariksEffects()).map(({ condition }) => condition)).toEqual(['blinded']);
  });

  it('Given ein Zustand, den der Zauber nicht beendet, When er gewählt wird, Then wird abgelehnt', async () => {
    const { marik, changeElaria } = await aParty();

    await expect(changeElaria(restorationOn('charmed', marik))).rejects.toThrow(InvalidCastTargetsError);
  });
});

describe('Eingetippte temporäre TP', () => {
  const falseLife = (amount: number | undefined, ...targetIds: string[]): StateChange => ({
    kind: 'castSpell',
    spellId: FALSE_LIFE.id,
    poolId: 'spellSlot:1',
    targetIds,
    ...(amount === undefined ? {} : { temporaryHitPoints: amount }),
  });

  it('Given Falsches Leben mit 7, When Elaria es wirkt, Then hat sie 7 temporäre TP', async () => {
    const { bed, lyra, elaria, changeElaria } = await aParty();

    await changeElaria(falseLife(7, elaria));

    const { character } = await bed.getCharacter.execute({ actorId: lyra, characterId: elaria });
    expect(character.state.temporaryHitPoints).toBe(7);
  });

  it('Given Falsches Leben mit 7, When Elaria 7 Schaden nimmt, Then endet das Zeichen mit den temporären TP', async () => {
    const { elaria, changeElaria, elariasEffects } = await aParty();
    await changeElaria(falseLife(7, elaria));

    await changeElaria({ kind: 'damage', amount: 7 });

    expect(await elariasEffects()).toEqual([]);
  });

  it('Given Falsches Leben mit 7, When Elaria 3 Schaden nimmt, Then bleibt das Zeichen', async () => {
    const { elaria, changeElaria, elariasEffects } = await aParty();
    await changeElaria(falseLife(7, elaria));

    await changeElaria({ kind: 'damage', amount: 3 });

    expect(namesOf(await elariasEffects())).toEqual(['Falsches Leben']);
  });

  it('Given Falsches Leben ohne Betrag, When Elaria es wirkt, Then wird abgelehnt', async () => {
    const { elaria, changeElaria } = await aParty();

    await expect(changeElaria(falseLife(undefined, elaria))).rejects.toThrow(InvalidCastTargetsError);
  });
});
