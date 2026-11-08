import type { Effect } from '@dnd/domain';
import { aSpell, CHARACTER_CATALOG, CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CharacterNotFoundError } from '../errors';
import type { SpellChange } from './spellChange';
import type { StateChange } from './stateChange';

const DETECT_MAGIC = '2014:magie-entdecken';
const BLESS = aSpell({ name: 'Segnen', level: 1, concentration: true, classes: ['wizard'] });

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
  const bed = new CharacterTestbed({ ...CHARACTER_CATALOG, spells: [...(CHARACTER_CATALOG.spells ?? []), BLESS] });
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
  return {
    bed,
    lyra,
    morn,
    campaignId,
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
