import { assertValidInviteLimits, type InviteUsage } from '../shared/inviteLifecycle';
import type { CampaignId, InviteToken, UserId } from '../shared/ids';

/** Wer über eine Einladung kommt, spielt mit. */
export interface CampaignInvite extends InviteUsage {
  readonly token: InviteToken;
  readonly campaignId: CampaignId;
  readonly createdBy: UserId;
  readonly createdAt: Date;
  readonly version: number;
}

export type NewInvite = Pick<
  CampaignInvite,
  'token' | 'campaignId' | 'createdBy' | 'createdAt' | 'expiresAt' | 'maxUses'
>;

export function createInvite(input: NewInvite): CampaignInvite {
  assertValidInviteLimits(input);
  return { ...input, uses: 0, revokedAt: null, version: 0 };
}
