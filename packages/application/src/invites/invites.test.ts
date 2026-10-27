import { CampaignPermissionError, InviteNotUsableError, asInviteToken } from '@dnd/domain';
import { CampaignTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { InviteNotFoundError } from '../errors';

const ONE_DAY = 24 * 60 * 60 * 1000;

async function campaignWithGm() {
  const bed = new CampaignTestbed();
  const gm = bed.user('Sl');
  const campaignId = await bed.campaignLedBy(gm, 'Grabmal der Vernichtung');
  return { bed, gm, campaignId };
}

describe('Einladungen', () => {
  it('Given eine Einladung, When ein Eingeladener die Vorschau öffnet, Then sieht er Abenteuer und Rolle', async () => {
    const { bed, gm, campaignId } = await campaignWithGm();
    const { token } = await bed.createInvite.execute({
      actorId: gm,
      campaignId,
      role: 'player',
      validForDays: 7,
      maxUses: null,
    });

    const preview = await bed.previewInvite.execute({ token, viewerId: null });

    expect(preview).toEqual({
      campaignName: 'Grabmal der Vernichtung',
      edition: '2014',
      role: 'player',
      status: 'usable',
      alreadyMember: false,
    });
  });

  it('Given eine Einladung, When sie angenommen wird, Then ist der Benutzer Mitglied mit der Rolle der Einladung', async () => {
    const { bed, gm, campaignId } = await campaignWithGm();
    const zoe = bed.user('Zoe');
    const { token } = await bed.createInvite.execute({
      actorId: gm,
      campaignId,
      role: 'spectator',
      validForDays: null,
      maxUses: null,
    });

    const result = await bed.acceptInvite.execute({ actorId: zoe, token });

    expect(result).toEqual({ campaignId, joined: true });
    const overview = await bed.getCampaignOverview.execute({ actorId: zoe, campaignId });
    expect(overview.viewerRole).toBe('spectator');
  });

  it('Given ein Mitglied, When es die Einladung erneut annimmt, Then wird keine Nutzung verbraucht', async () => {
    const { bed, gm, campaignId } = await campaignWithGm();
    const zoe = bed.user('Zoe');
    const { token } = await bed.createInvite.execute({
      actorId: gm,
      campaignId,
      role: 'player',
      validForDays: null,
      maxUses: 2,
    });
    await bed.acceptInvite.execute({ actorId: zoe, token });

    const secondAttempt = await bed.acceptInvite.execute({ actorId: zoe, token });

    expect(secondAttempt.joined).toBe(false);
    const [invite] = await bed.listInvites.execute({ actorId: gm, campaignId });
    expect(invite?.uses).toBe(1);
  });

  it('Given eine Einladung für eine Person, When eine zweite sie nutzt, Then ist sie erschöpft', async () => {
    const { bed, gm, campaignId } = await campaignWithGm();
    const { token } = await bed.createInvite.execute({
      actorId: gm,
      campaignId,
      role: 'player',
      validForDays: null,
      maxUses: 1,
    });
    await bed.acceptInvite.execute({ actorId: bed.user('Zoe'), token });

    await expect(bed.acceptInvite.execute({ actorId: bed.user('Anton'), token })).rejects.toThrow(
      new InviteNotUsableError('exhausted'),
    );
  });

  it('Given eine Einladung mit Ablauf, When sie danach genutzt wird, Then ist sie abgelaufen', async () => {
    const { bed, gm, campaignId } = await campaignWithGm();
    const { token } = await bed.createInvite.execute({
      actorId: gm,
      campaignId,
      role: 'player',
      validForDays: 1,
      maxUses: null,
    });
    bed.clock.advanceBy(ONE_DAY);

    await expect(bed.acceptInvite.execute({ actorId: bed.user('Zoe'), token })).rejects.toThrow(
      new InviteNotUsableError('expired'),
    );
  });

  it('Given eine widerrufene Einladung, When sie aufgelistet oder genutzt wird, Then ist sie weg bzw. unbrauchbar', async () => {
    const { bed, gm, campaignId } = await campaignWithGm();
    const { token } = await bed.createInvite.execute({
      actorId: gm,
      campaignId,
      role: 'player',
      validForDays: null,
      maxUses: null,
    });

    await bed.revokeInvite.execute({ actorId: gm, token });

    expect(await bed.listInvites.execute({ actorId: gm, campaignId })).toEqual([]);
    await expect(bed.acceptInvite.execute({ actorId: bed.user('Zoe'), token })).rejects.toThrow(
      new InviteNotUsableError('revoked'),
    );
  });

  it('Given ein Spieler, When er eine Einladung erstellen will, Then wird das verweigert', async () => {
    const { bed, gm, campaignId } = await campaignWithGm();
    const zoe = bed.user('Zoe');
    await bed.join(campaignId, { invitedBy: gm, userId: zoe, role: 'player' });

    await expect(
      bed.createInvite.execute({ actorId: zoe, campaignId, role: 'player', validForDays: null, maxUses: null }),
    ).rejects.toThrow(CampaignPermissionError);
  });

  it('Given ein unbekannter Link, When er geöffnet wird, Then gibt es keine Einladung', async () => {
    const { bed } = await campaignWithGm();

    await expect(bed.previewInvite.execute({ token: asInviteToken('gibt-es-nicht'), viewerId: null })).rejects.toThrow(
      InviteNotFoundError,
    );
  });
});
