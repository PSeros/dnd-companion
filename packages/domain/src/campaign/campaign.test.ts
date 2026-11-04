import { describe, expect, it } from 'vitest';
import { asCampaignId, asUserId } from '../shared/ids';
import {
  addMember,
  assertCampaignPermission,
  canRemoveMember,
  AlreadyCampaignMemberError,
  CampaignPermissionError,
  changeCampaignRules,
  createCampaign,
  InvalidCampaignError,
  removeMember,
  roleOf,
  type Campaign,
} from './campaign';
import type { CampaignRole } from './campaignRole';

const GM = asUserId('gm');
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
  return withMembers(aCampaign(), { [PLAYER]: 'player', [OTHER_PLAYER]: 'player' });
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

    expect(() => addMember(campaign, { userId: PLAYER, role: 'player', joinedAt: NOW })).toThrow(
      AlreadyCampaignMemberError,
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

describe('assertCampaignPermission', () => {
  it('Given ein Mitspieler, When er einladen will, Then darf er das nicht', () => {
    expect(() => assertCampaignPermission(aFullTable(), PLAYER, 'manageInvites')).toThrow(CampaignPermissionError);
  });
});

describe('canRemoveMember', () => {
  it('Given die SL, When sie gefragt wird, Then darf sie Mitspieler entfernen, aber nicht sich selbst', () => {
    const campaign = aFullTable();

    expect([
      canRemoveMember(campaign, { actorId: GM, memberId: PLAYER }),
      canRemoveMember(campaign, { actorId: GM, memberId: GM }),
    ]).toEqual([true, false]);
  });
});

describe('changeCampaignRules', () => {
  const gm = asUserId('gm');
  const player = asUserId('player');
  const campaign = addMember(
    createCampaign({
      id: asCampaignId('c'),
      name: 'Runde',
      description: '',
      edition: '2014',
      gameMasterId: gm,
      createdAt: new Date(0),
    }),
    { userId: player, role: 'player', joinedAt: new Date(0) },
  );

  it('Given die SL, When sie die Traglast abschaltet, Then gilt das für das Abenteuer', () => {
    const result = changeCampaignRules(campaign, {
      actorId: gm,
      rules: { encumbrance: 'off', wildShapeCreatures: 'beasts', hitPointVisibility: 'status' },
    });

    expect(result.rules).toEqual({ encumbrance: 'off', wildShapeCreatures: 'beasts', hitPointVisibility: 'status' });
  });

  it('Given ein Spieler, When er die Regeln ändern will, Then darf er das nicht', () => {
    const change = () =>
      changeCampaignRules(campaign, {
        actorId: player,
        rules: { encumbrance: 'variant', wildShapeCreatures: 'anyCreature', hitPointVisibility: 'exact' },
      });

    expect(change).toThrow(CampaignPermissionError);
  });

  it('Given ein neues Abenteuer, When es angelegt wird, Then gilt die einfache Traglast und Tiergestalt nur in Tiere', () => {
    expect(campaign.rules).toEqual({
      encumbrance: 'standard',
      wildShapeCreatures: 'beasts',
      hitPointVisibility: 'status',
    });
  });
});
