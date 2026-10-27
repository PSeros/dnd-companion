import { CampaignPermissionError } from '@dnd/domain';
import { CampaignTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { CampaignNotFoundError } from '../errors';

describe('Abenteuer anlegen und auflisten', () => {
  it('Given ein Benutzer, When er ein Abenteuer anlegt, Then ist er darin SL', async () => {
    const bed = new CampaignTestbed();
    const ana = bed.user('Ana');

    const campaignId = await bed.campaignLedBy(ana, 'Verschollen auf Maligol');

    expect(await bed.listMyCampaigns.execute({ actorId: ana })).toEqual([
      {
        id: campaignId,
        name: 'Verschollen auf Maligol',
        edition: '2014',
        role: 'gm',
        memberCount: 1,
        createdAt: new Date('2026-10-27T18:00:00Z'),
      },
    ]);
  });

  it('Given zwei Abenteuer, When ein Benutzer seine Liste abruft, Then sieht er nur seine – neueste zuerst', async () => {
    const bed = new CampaignTestbed();
    const ana = bed.user('Ana');
    const ben = bed.user('Ben');
    await bed.campaignLedBy(ana, 'Altes Abenteuer');
    bed.clock.advanceBy(60_000);
    await bed.campaignLedBy(ana, 'Neues Abenteuer');
    await bed.campaignLedBy(ben, 'Bens Abenteuer');

    const names = (await bed.listMyCampaigns.execute({ actorId: ana })).map((campaign) => campaign.name);

    expect(names).toEqual(['Neues Abenteuer', 'Altes Abenteuer']);
  });
});

describe('Abenteuer-Übersicht', () => {
  it('Given eine Gruppe, When ein Spieler die Übersicht öffnet, Then sieht er alle Mitglieder nach Rolle sortiert', async () => {
    const bed = new CampaignTestbed();
    const gm = bed.user('Sl');
    const zoe = bed.user('Zoe');
    const anton = bed.user('Anton');
    const campaignId = await bed.campaignLedBy(gm);
    await bed.join(campaignId, { invitedBy: gm, userId: zoe, role: 'player' });
    await bed.join(campaignId, { invitedBy: gm, userId: anton, role: 'player' });

    const overview = await bed.getCampaignOverview.execute({ actorId: zoe, campaignId });

    expect(overview.members.map((member) => [member.displayName, member.role])).toEqual([
      ['Sl', 'gm'],
      ['Anton', 'player'],
      ['Zoe', 'player'],
    ]);
    expect(overview.viewerRole).toBe('player');
    expect(overview.permissions).toEqual({ manageInvites: false, manageMembers: false, editSettings: false });
  });

  it('Given ein SL, When er die Übersicht öffnet, Then darf er Spieler verwalten, aber sich selbst nicht entfernen', async () => {
    const bed = new CampaignTestbed();
    const gm = bed.user('Sl');
    const zoe = bed.user('Zoe');
    const campaignId = await bed.campaignLedBy(gm);
    await bed.join(campaignId, { invitedBy: gm, userId: zoe, role: 'player' });

    const overview = await bed.getCampaignOverview.execute({ actorId: gm, campaignId });

    const [gmView, zoeView] = overview.members;
    expect(gmView).toMatchObject({ isViewer: true, canChangeRole: false, canRemove: false });
    expect(zoeView).toMatchObject({ isViewer: false, canChangeRole: true, canRemove: true });
    expect(overview.assignableRoles).toEqual(['co_gm', 'player', 'spectator']);
  });

  it('Given ein Fremder, When er die Übersicht abruft, Then wird die Existenz des Abenteuers nicht verraten', async () => {
    const bed = new CampaignTestbed();
    const campaignId = await bed.campaignLedBy(bed.user('Sl'));

    await expect(bed.getCampaignOverview.execute({ actorId: bed.user('Fremd'), campaignId })).rejects.toThrow(
      CampaignNotFoundError,
    );
  });
});

describe('Mitglieder verwalten', () => {
  it('Given ein Spieler, When der SL ihn zum Co-SL macht, Then hat er die neue Rolle', async () => {
    const bed = new CampaignTestbed();
    const gm = bed.user('Sl');
    const zoe = bed.user('Zoe');
    const campaignId = await bed.campaignLedBy(gm);
    await bed.join(campaignId, { invitedBy: gm, userId: zoe, role: 'player' });

    await bed.changeMemberRole.execute({ actorId: gm, campaignId, memberId: zoe, role: 'co_gm' });

    const overview = await bed.getCampaignOverview.execute({ actorId: zoe, campaignId });
    expect(overview.viewerRole).toBe('co_gm');
  });

  it('Given zwei Spieler, When einer den anderen entfernen will, Then wird das verweigert', async () => {
    const bed = new CampaignTestbed();
    const gm = bed.user('Sl');
    const zoe = bed.user('Zoe');
    const anton = bed.user('Anton');
    const campaignId = await bed.campaignLedBy(gm);
    await bed.join(campaignId, { invitedBy: gm, userId: zoe, role: 'player' });
    await bed.join(campaignId, { invitedBy: gm, userId: anton, role: 'player' });

    await expect(bed.removeMember.execute({ actorId: zoe, campaignId, memberId: anton })).rejects.toThrow(
      CampaignPermissionError,
    );
  });

  it('Given ein Spieler, When er das Abenteuer verlässt, Then taucht es nicht mehr in seiner Liste auf', async () => {
    const bed = new CampaignTestbed();
    const gm = bed.user('Sl');
    const zoe = bed.user('Zoe');
    const campaignId = await bed.campaignLedBy(gm);
    await bed.join(campaignId, { invitedBy: gm, userId: zoe, role: 'player' });

    await bed.removeMember.execute({ actorId: zoe, campaignId, memberId: zoe });

    expect(await bed.listMyCampaigns.execute({ actorId: zoe })).toEqual([]);
  });
});
