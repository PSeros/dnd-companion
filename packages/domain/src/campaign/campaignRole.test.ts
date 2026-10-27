import { describe, expect, it } from 'vitest';
import { hasCampaignPermission, outranks, rolesAssignableBy } from './campaignRole';

describe('hasCampaignPermission', () => {
  it('erlaubt dem SL alles', () => {
    expect(hasCampaignPermission('gm', 'manageInvites')).toBe(true);
    expect(hasCampaignPermission('gm', 'manageMembers')).toBe(true);
    expect(hasCampaignPermission('gm', 'editSettings')).toBe(true);
  });

  it('erlaubt dem Co-SL Einladungen und Mitglieder, aber keine Abenteuer-Einstellungen', () => {
    expect(hasCampaignPermission('co_gm', 'manageInvites')).toBe(true);
    expect(hasCampaignPermission('co_gm', 'manageMembers')).toBe(true);
    expect(hasCampaignPermission('co_gm', 'editSettings')).toBe(false);
  });

  it.each(['player', 'spectator'] as const)('erlaubt %s keine Verwaltung', (role) => {
    expect(hasCampaignPermission(role, 'manageInvites')).toBe(false);
    expect(hasCampaignPermission(role, 'manageMembers')).toBe(false);
    expect(hasCampaignPermission(role, 'editSettings')).toBe(false);
  });
});

describe('outranks', () => {
  it('ordnet SL > Co-SL > Spieler > Zuschauer', () => {
    expect(outranks('gm', 'co_gm')).toBe(true);
    expect(outranks('co_gm', 'player')).toBe(true);
    expect(outranks('player', 'spectator')).toBe(true);
    expect(outranks('co_gm', 'co_gm')).toBe(false);
    expect(outranks('player', 'gm')).toBe(false);
  });
});

describe('rolesAssignableBy', () => {
  it('lässt den SL alle Rollen außer SL vergeben', () => {
    expect(rolesAssignableBy('gm')).toEqual(['co_gm', 'player', 'spectator']);
  });

  it('lässt den Co-SL nur Rollen unterhalb der eigenen vergeben', () => {
    expect(rolesAssignableBy('co_gm')).toEqual(['player', 'spectator']);
  });

  it('lässt Spieler keine Rollen vergeben', () => {
    expect(rolesAssignableBy('player')).toEqual([]);
  });
});
