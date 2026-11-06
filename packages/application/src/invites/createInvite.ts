import {
  asInviteToken,
  assertCampaignPermission,
  type CampaignId,
  createInvite,
  type InviteToken,
  type UserId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';
import { inviteExpiry } from './inviteExpiry';

export interface CreateInviteInput {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  /** null = läuft nie ab */
  readonly validForDays: number | null;
  /** null = beliebig oft nutzbar */
  readonly maxUses: number | null;
}

export class CreateInvite {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; ids: IdGenerator; clock: Clock }) {}

  async execute(input: CreateInviteInput): Promise<{ readonly token: InviteToken }> {
    return this.deps.unitOfWork.run(async ({ campaigns, invites }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      assertCampaignPermission(campaign, input.actorId, 'manageInvites');
      const now = this.deps.clock.now();
      const invite = createInvite({
        token: asInviteToken(this.deps.ids.next()),
        campaignId: campaign.id,
        createdBy: input.actorId,
        createdAt: now,
        expiresAt: inviteExpiry(now, input.validForDays),
        maxUses: input.maxUses,
      });
      await invites.save(invite);
      return { token: invite.token };
    });
  }
}
