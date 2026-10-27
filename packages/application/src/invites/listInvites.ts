import {
  type AssignableRole,
  assertCampaignPermission,
  type CampaignId,
  inviteStatus,
  type InviteStatus,
  type InviteToken,
  type UserId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';

export interface InviteView {
  readonly token: InviteToken;
  readonly role: AssignableRole;
  readonly status: InviteStatus;
  readonly uses: number;
  readonly maxUses: number | null;
  readonly expiresAt: Date | null;
  readonly createdAt: Date;
}

/** Listet alle nicht widerrufenen Einladungen, neueste zuerst. */
export class ListInvites {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; clock: Clock }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<readonly InviteView[]> {
    const now = this.deps.clock.now();
    const invites = await this.deps.unitOfWork.run(async ({ campaigns, invites: inviteRepository }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      assertCampaignPermission(campaign, input.actorId, 'manageInvites');
      return inviteRepository.findByCampaign(campaign.id);
    });
    return invites
      .map((invite) => ({
        token: invite.token,
        role: invite.role,
        status: inviteStatus(invite, now),
        uses: invite.uses,
        maxUses: invite.maxUses,
        expiresAt: invite.expiresAt,
        createdAt: invite.createdAt,
      }))
      .filter((invite) => invite.status !== 'revoked')
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
}
