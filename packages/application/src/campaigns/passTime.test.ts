import { CampaignPermissionError, type Effect } from '@dnd/domain';
import { CharacterTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';

/** Mira leitet, Lyra spielt Elaria; Elaria trägt Segnen mit noch so vielen Runden. */
async function aBlessedTable(remaining: number) {
  const bed = new CharacterTestbed();
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  const characterId = await bed.characterOf(lyra, 'Elaria');
  await bed.assignToCampaign.execute({ actorId: lyra, characterId, campaignId });
  const blessing: Omit<Effect, 'id'> = {
    name: 'Segnen',
    source: 'spell',
    changes: [],
    duration: { kind: 'rounds', remaining, total: 10, tickOn: 'startOfTurn', anchorId: characterId },
  };
  await bed.changeState.execute({ actorId: lyra, characterId, change: { kind: 'applyEffect', effect: blessing } });
  const effects = async () => (await bed.getCharacter.execute({ actorId: lyra, characterId })).character.state.effects;
  return { bed, mira, lyra, campaignId, effects };
}

describe('Zeit vergeht', () => {
  it('Given Segnen mit noch 10 Runden, When die SL 1 Minute einträgt, Then ist es vorbei', async () => {
    const { bed, mira, campaignId, effects } = await aBlessedTable(10);

    await bed.passTime.execute({ actorId: mira, campaignId, rounds: 10 });

    expect(await effects()).toEqual([]);
  });

  it('Given Segnen mit noch 10 Runden, When die SL 3 Runden einträgt, Then bleiben 7', async () => {
    const { bed, mira, campaignId, effects } = await aBlessedTable(10);

    await bed.passTime.execute({ actorId: mira, campaignId, rounds: 3 });

    expect((await effects()).map(({ duration }) => (duration.kind === 'rounds' ? duration.remaining : null))).toEqual([
      7,
    ]);
  });

  it('Given ein Spieler, When er Zeit eintragen will, Then wird das abgelehnt', async () => {
    const { bed, lyra, campaignId } = await aBlessedTable(10);

    await expect(bed.passTime.execute({ actorId: lyra, campaignId, rounds: 10 })).rejects.toThrow(
      CampaignPermissionError,
    );
  });
});
