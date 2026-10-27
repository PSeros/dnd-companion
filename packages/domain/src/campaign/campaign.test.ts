import { describe, expect, it } from 'vitest';
import { asCampaignId, asUserId } from '../shared/ids';
import {
  addMember,
  assertMayInvite,
  canRemoveMember,
  AlreadyCampaignMemberError,
  CampaignPermissionError,
  changeMemberRole,
  createCampaign,
  InvalidCampaignError,
  NotCampaignMemberError,
  removeMember,
  roleOf,
  type Campaign,
} from './campaign';
import type { CampaignRole } from './campaignRole';

const GM = asUserId('gm');
const CO_GM = asUserId('co-gm');
const PLAYER = asUserId('player');
const OTHER_PLAYER = asUserId('other-player');
const STRANGER = asUserId('stranger');
const NOW = new Date('2026-10-27T18:00:00Z');

function aCampaign(): Campaign {
  return createCampaign({
    id: asCampaignId('c-1'),
    name: 'Grabmal der Vernichtung',
    description: '',
    edition: '2014',
    gameMasterId: GM,
    createdAt: NOW,
  });
}

function withMembers(campaign: Campaign, members: Readonly<Record<string, CampaignRole>>): Campaign {
  return Object.entries(members).reduce(
    (current, [userId, role]) => addMember(current, { userId: asUserId(userId), role, joinedAt: NOW }),
    campaign,
  );
}

function aFullTable(): Campaign {
  return withMembers(aCampaign(), { [CO_GM]: 'co_gm', [PLAYER]: 'player', [OTHER_PLAYER]: 'player' });
}

describe('createCampaign', () => {
  it('macht den Ersteller zum SL und kürzt Leerraum im Namen', () => {
    const campaign = createCampaign({
      id: asCampaignId('c-1'),
      name: '  Verschollen auf Maligol  ',
      description: 'Weihnachts-Oneshot',
      edition: '2024',
      gameMasterId: GM,
      createdAt: NOW,
    });

    expect(campaign.name).toBe('Verschollen auf Maligol');
    expect(campaign.edition).toBe('2024');
    expect(campaign.members).toEqual([{ userId: GM, role: 'gm', joinedAt: NOW }]);
    expect(campaign.version).toBe(0);
  });

  it.each(['', '   ', 'x'.repeat(81)])('lehnt ungültigen Namen "%s" ab', (name) => {
    expect(() =>
      createCampaign({
        id: asCampaignId('c'),
        name,
        description: '',
        edition: '2014',
        gameMasterId: GM,
        createdAt: NOW,
      }),
    ).toThrow(InvalidCampaignError);
  });

  it('lehnt zu lange Beschreibungen ab', () => {
    expect(() =>
      createCampaign({
        id: asCampaignId('c'),
        name: 'Name',
        description: 'x'.repeat(2001),
        edition: '2014',
        gameMasterId: GM,
        createdAt: NOW,
      }),
    ).toThrow(InvalidCampaignError);
  });
});

describe('roleOf', () => {
  it('liefert die Rolle eines Mitglieds und undefined für Fremde', () => {
    const campaign = aFullTable();

    expect(roleOf(campaign, PLAYER)).toBe('player');
    expect(roleOf(campaign, STRANGER)).toBeUndefined();
  });
});

describe('addMember', () => {
  it('lehnt doppelte Mitgliedschaft ab', () => {
    const campaign = aFullTable();

    expect(() => addMember(campaign, { userId: PLAYER, role: 'spectator', joinedAt: NOW })).toThrow(
      AlreadyCampaignMemberError,
    );
  });
});

describe('changeMemberRole', () => {
  it('erlaubt dem SL, einen Spieler zum Co-SL zu machen', () => {
    const campaign = changeMemberRole(aFullTable(), { actorId: GM, memberId: PLAYER, role: 'co_gm' });

    expect(roleOf(campaign, PLAYER)).toBe('co_gm');
  });

  it('erlaubt dem Co-SL, Spieler zu Zuschauern zu machen', () => {
    const campaign = changeMemberRole(aFullTable(), { actorId: CO_GM, memberId: PLAYER, role: 'spectator' });

    expect(roleOf(campaign, PLAYER)).toBe('spectator');
  });

  it('verbietet dem Co-SL, jemanden auf seine eigene Stufe zu befördern', () => {
    expect(() => changeMemberRole(aFullTable(), { actorId: CO_GM, memberId: PLAYER, role: 'co_gm' })).toThrow(
      CampaignPermissionError,
    );
  });

  it('verbietet dem Co-SL, andere Co-SL oder den SL zu ändern', () => {
    const campaign = withMembers(aFullTable(), { 'second-co-gm': 'co_gm' });

    expect(() =>
      changeMemberRole(campaign, { actorId: CO_GM, memberId: asUserId('second-co-gm'), role: 'player' }),
    ).toThrow(CampaignPermissionError);
    expect(() => changeMemberRole(campaign, { actorId: CO_GM, memberId: GM, role: 'player' })).toThrow(
      CampaignPermissionError,
    );
  });

  it('verbietet Spielern jede Rollenänderung', () => {
    expect(() =>
      changeMemberRole(aFullTable(), { actorId: PLAYER, memberId: OTHER_PLAYER, role: 'spectator' }),
    ).toThrow(CampaignPermissionError);
  });

  it('meldet unbekannte Mitglieder', () => {
    expect(() => changeMemberRole(aFullTable(), { actorId: GM, memberId: STRANGER, role: 'player' })).toThrow(
      NotCampaignMemberError,
    );
  });
});

describe('removeMember', () => {
  it('erlaubt dem SL, Spieler zu entfernen', () => {
    const campaign = removeMember(aFullTable(), { actorId: GM, memberId: PLAYER });

    expect(roleOf(campaign, PLAYER)).toBeUndefined();
  });

  it('erlaubt Spielern, das Abenteuer selbst zu verlassen', () => {
    const campaign = removeMember(aFullTable(), { actorId: PLAYER, memberId: PLAYER });

    expect(roleOf(campaign, PLAYER)).toBeUndefined();
  });

  it('verbietet dem SL, das eigene Abenteuer zu verlassen', () => {
    expect(() => removeMember(aFullTable(), { actorId: GM, memberId: GM })).toThrow(CampaignPermissionError);
  });

  it('verbietet Spielern, andere zu entfernen', () => {
    expect(() => removeMember(aFullTable(), { actorId: PLAYER, memberId: OTHER_PLAYER })).toThrow(
      CampaignPermissionError,
    );
  });
});

describe('assertMayInvite', () => {
  it('erlaubt dem Co-SL, Spieler einzuladen', () => {
    expect(() => assertMayInvite(aFullTable(), CO_GM, 'player')).not.toThrow();
  });

  it('verbietet dem Co-SL, weitere Co-SL einzuladen', () => {
    expect(() => assertMayInvite(aFullTable(), CO_GM, 'co_gm')).toThrow(CampaignPermissionError);
  });

  it('verbietet Spielern, Einladungen zu erstellen', () => {
    expect(() => assertMayInvite(aFullTable(), PLAYER, 'spectator')).toThrow(CampaignPermissionError);
  });
});

describe('canRemoveMember', () => {
  it('beantwortet die Frage, ohne etwas zu verändern', () => {
    const campaign = aFullTable();

    expect(canRemoveMember(campaign, { actorId: CO_GM, memberId: PLAYER })).toBe(true);
    expect(canRemoveMember(campaign, { actorId: CO_GM, memberId: GM })).toBe(false);
    expect(roleOf(campaign, PLAYER)).toBe('player');
  });
});
