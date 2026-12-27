import {
  assertCampaignPermission,
  type CampaignId,
  inviteStatus,
  type InviteStatus,
  type InviteToken,
  type InviteUsage,
  type UserId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';

export interface InviteView {
  readonly token: InviteToken;
  readonly status: InviteStatus;
  readonly uses: number;
  readonly maxUses: number | null;
  readonly expiresAt: Date | null;
  readonly createdAt: Date;
}

/** Alle nicht widerrufenen Einladungen, neueste zuerst. */
export function toInviteViews(
  invites: readonly (InviteUsage & { readonly token: InviteToken; readonly createdAt: Date })[],
  now: Date,
): readonly InviteView[] {
  return invites
    .map((invite) => ({
      token: invite.token,
      status: inviteStatus(invite, now),
      uses: invite.uses,
      maxUses: invite.maxUses,
      expiresAt: invite.expiresAt,
      createdAt: invite.createdAt,
    }))
    .filter((invite) => invite.status !== 'revoked')
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export class ListInvites {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; clock: Clock }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<readonly InviteView[]> {
    const invites = await this.deps.unitOfWork.read(async ({ campaigns, invites: inviteRepository }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      assertCampaignPermission(campaign, input.actorId, 'manageInvites');
      return inviteRepository.findByCampaign(campaign.id);
    });
    return toInviteViews(invites, this.deps.clock.now());
  }
}
