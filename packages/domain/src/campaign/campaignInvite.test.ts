import { describe, expect, it } from 'vitest';
import { asCampaignId, asInviteToken, asUserId } from '../shared/ids';
import {
  InvalidInviteError,
  inviteStatus,
  InviteNotUsableError,
  redeemInvite,
  revokeInvite,
} from '../shared/inviteLifecycle';
import { createInvite, type CampaignInvite, type NewInvite } from './campaignInvite';

const CREATED_AT = new Date('2026-10-27T18:00:00Z');
const ONE_DAY_LATER = new Date('2026-10-28T18:00:00Z');
const TWO_DAYS_LATER = new Date('2026-10-29T18:00:00Z');

function anInvite(overrides: Partial<NewInvite> = {}): CampaignInvite {
  return createInvite({
    token: asInviteToken('token-1'),
    campaignId: asCampaignId('c-1'),
    createdBy: asUserId('gm'),
    createdAt: CREATED_AT,
    expiresAt: TWO_DAYS_LATER,
    maxUses: 2,
    ...overrides,
  });
}

describe('inviteStatus', () => {
  it('ist nutzbar, solange nichts dagegen spricht', () => {
    expect(inviteStatus(anInvite(), ONE_DAY_LATER)).toBe('usable');
  });

  it('läuft zum Ablaufzeitpunkt ab', () => {
    expect(inviteStatus(anInvite(), TWO_DAYS_LATER)).toBe('expired');
  });

  it('ist ohne Ablaufdatum und Nutzungsgrenze unbegrenzt nutzbar', () => {
    const invite = anInvite({ expiresAt: null, maxUses: null });

    expect(inviteStatus(invite, new Date('2030-01-01T00:00:00Z'))).toBe('usable');
  });

  it('ist erschöpft, wenn alle Nutzungen verbraucht sind', () => {
    const used = redeemInvite(redeemInvite(anInvite(), ONE_DAY_LATER), ONE_DAY_LATER);

    expect(inviteStatus(used, ONE_DAY_LATER)).toBe('exhausted');
  });

  it('ist nach dem Widerruf unbrauchbar', () => {
    const revoked = revokeInvite(anInvite(), ONE_DAY_LATER);

    expect(inviteStatus(revoked, ONE_DAY_LATER)).toBe('revoked');
  });
});

describe('redeemInvite', () => {
  it('zählt die Nutzung hoch', () => {
    const redeemed = redeemInvite(anInvite(), ONE_DAY_LATER);

    expect(redeemed.uses).toBe(1);
  });

  it('lehnt unbrauchbare Einladungen mit Grund ab', () => {
    expect(() => redeemInvite(anInvite(), TWO_DAYS_LATER)).toThrow(new InviteNotUsableError('expired'));
  });
});

describe('createInvite', () => {
  it.each([0, -1, 1.5])('lehnt maxUses = %s ab', (maxUses) => {
    expect(() => anInvite({ maxUses })).toThrow(InvalidInviteError);
  });

  it('lehnt ein Ablaufdatum vor der Erstellung ab', () => {
    expect(() => anInvite({ expiresAt: new Date('2026-10-26T18:00:00Z') })).toThrow(InvalidInviteError);
  });
});
