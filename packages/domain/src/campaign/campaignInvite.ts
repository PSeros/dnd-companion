import type { CampaignId, InviteToken, UserId } from '../shared/ids';
import type { AssignableRole } from './campaignRole';

export type InviteStatus = 'usable' | 'expired' | 'exhausted' | 'revoked';

export interface CampaignInvite {
  readonly token: InviteToken;
  readonly campaignId: CampaignId;
  readonly role: AssignableRole;
  readonly createdBy: UserId;
  readonly createdAt: Date;
  /** null = läuft nie ab */
  readonly expiresAt: Date | null;
  /** null = beliebig oft nutzbar */
  readonly maxUses: number | null;
  readonly uses: number;
  readonly revokedAt: Date | null;
  readonly version: number;
}

export type NewInvite = Pick<
  CampaignInvite,
  'token' | 'campaignId' | 'role' | 'createdBy' | 'createdAt' | 'expiresAt' | 'maxUses'
>;

export class InvalidInviteError extends Error {
  constructor(reason: string) {
    super(`Ungültige Einladung: ${reason}`);
    this.name = 'InvalidInviteError';
  }
}

export class InviteNotUsableError extends Error {
  constructor(readonly status: Exclude<InviteStatus, 'usable'>) {
    super(`Einladung ist nicht nutzbar: ${status}`);
    this.name = 'InviteNotUsableError';
  }
}

export function createInvite(input: NewInvite): CampaignInvite {
  assertValidMaxUses(input.maxUses);
  assertExpiresAfterCreation(input);
  return { ...input, uses: 0, revokedAt: null, version: 0 };
}

export function inviteStatus(invite: CampaignInvite, now: Date): InviteStatus {
  if (invite.revokedAt !== null) {
    return 'revoked';
  }
  if (invite.expiresAt !== null && now >= invite.expiresAt) {
    return 'expired';
  }
  if (invite.maxUses !== null && invite.uses >= invite.maxUses) {
    return 'exhausted';
  }
  return 'usable';
}

export function redeemInvite(invite: CampaignInvite, now: Date): CampaignInvite {
  const status = inviteStatus(invite, now);
  if (status !== 'usable') {
    throw new InviteNotUsableError(status);
  }
  return { ...invite, uses: invite.uses + 1 };
}

export function revokeInvite(invite: CampaignInvite, now: Date): CampaignInvite {
  return { ...invite, revokedAt: invite.revokedAt ?? now };
}

function assertValidMaxUses(maxUses: number | null): void {
  if (maxUses !== null && (!Number.isInteger(maxUses) || maxUses < 1)) {
    throw new InvalidInviteError('maxUses muss eine positive ganze Zahl sein');
  }
}

function assertExpiresAfterCreation(input: NewInvite): void {
  if (input.expiresAt !== null && input.expiresAt <= input.createdAt) {
    throw new InvalidInviteError('Ablaufdatum muss nach der Erstellung liegen');
  }
}
