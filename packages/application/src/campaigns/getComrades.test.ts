import type { HitPointVisibility, UserId } from '@dnd/domain';
import { aMonster, CHARACTER_CATALOG, CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CharacterNotFoundError } from '../errors';

/** Mira leitet. Lyra spielt Elaria, Morn spielt Marik; Marik hat 2 von 7 TP. */
async function aParty(rule: HitPointVisibility) {
  const bed = new CharacterTestbed({ ...CHARACTER_CATALOG, monsters: [aMonster({ name: 'Wolf' })] });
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
  await bed.changeState.execute({ actorId: morn, characterId: marik, change: { kind: 'damage', amount: 5 } });
  await bed.updateCampaignRules.execute({
    actorId: mira,
    campaignId,
    rules: { encumbrance: 'standard', wildShapeCreatures: 'beasts', hitPointVisibility: rule },
  });
  const comradesOf = (actorId: UserId, characterId: typeof elaria) => bed.getComrades.execute({ actorId, characterId });
  return { bed, mira, lyra, morn, campaignId, elaria, marik, comradesOf };
}

describe('GetComrades', () => {
  it('Given genaue Werte erlaubt, When Lyra die Kameraden lädt, Then steht Marik mit seinen TP da', async () => {
    const { lyra, elaria, marik, comradesOf } = await aParty('exact');

    expect(await comradesOf(lyra, elaria)).toEqual([
      { id: marik, name: 'Marik', health: { kind: 'exact', current: 2, maximum: 7 }, companions: [] },
    ]);
  });

  it('Given nur der Zustand erlaubt, When Lyra die Kameraden lädt, Then kommen keine Zahlen zum Client', async () => {
    const { lyra, elaria, comradesOf } = await aParty('status');

    const [comrade] = await comradesOf(lyra, elaria);

    expect(comrade?.health).toEqual({ kind: 'status', status: 'critical' });
  });

  it('Given nichts erlaubt, When Lyra die Kameraden lädt, Then erfährt sie nichts über die TP', async () => {
    const { lyra, elaria, comradesOf } = await aParty('none');

    const [comrade] = await comradesOf(lyra, elaria);

    expect(comrade?.health).toEqual({ kind: 'hidden' });
  });

  it('Given nichts erlaubt und ein zweiter Held von Lyra, When sie die Kameraden lädt, Then sieht sie ihren genau', async () => {
    const { bed, lyra, campaignId, elaria, comradesOf } = await aParty('none');
    const thorek = await bed.characterOf(lyra, 'Thorek');
    await bed.assignToCampaign.execute({ actorId: lyra, characterId: thorek, campaignId });

    const comrades = await comradesOf(lyra, elaria);

    expect(comrades.map(({ name, health }) => [name, health.kind])).toEqual([
      ['Marik', 'hidden'],
      ['Thorek', 'exact'],
    ]);
  });

  it.each([
    ['exact', { kind: 'exact', current: 11, maximum: 11 }],
    ['hidden', { kind: 'hidden' }],
  ] as const)(
    'Given ein gerufener Wolf, When die Regel %s gilt, Then folgt er der Sichtbarkeit seines Helden',
    async (kind, health) => {
      const { bed, lyra, morn, elaria, marik, comradesOf } = await aParty(kind === 'exact' ? 'exact' : 'none');
      await bed.changeCompanions.execute({
        actorId: morn,
        characterId: marik,
        change: { kind: 'favorite', creatureId: '2014:wolf' },
      });
      await bed.changeCompanions.execute({
        actorId: morn,
        characterId: marik,
        change: { kind: 'call', creatureId: '2014:wolf', count: 1, bonded: false },
      });

      const [comrade] = await comradesOf(lyra, elaria);

      expect(comrade?.companions.map((companion) => [companion.name, companion.health])).toEqual([['Wolf', health]]);
    },
  );

  it('Given ein Charakter ohne Abenteuer, When die Kameraden geladen werden, Then gibt es keine', async () => {
    const { bed, lyra, comradesOf } = await aParty('exact');
    const lonely = await bed.characterOf(lyra, 'Einsam');

    expect(await comradesOf(lyra, lonely)).toEqual([]);
  });

  it('Given ein fremder Charakter, When jemand dessen Kameraden lädt, Then gibt es ihn für ihn nicht', async () => {
    const { lyra, marik, comradesOf } = await aParty('exact');

    await expect(comradesOf(lyra, marik)).rejects.toThrow(CharacterNotFoundError);
  });
});
