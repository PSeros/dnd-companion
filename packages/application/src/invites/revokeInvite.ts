import { assertCampaignPermission, type InviteToken, revokeInvite, type UserId } from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadInvite } from './loadInvite';

export class RevokeInvite {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; clock: Clock }) {}

  async execute(input: { readonly actorId: UserId; readonly token: InviteToken }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, invites }) => {
      const invite = await loadInvite(invites, input.token);
      const campaign = await loadCampaignForMember(campaigns, invite.campaignId, input.actorId);
      assertCampaignPermission(campaign, input.actorId, 'manageInvites');
      await invites.save(revokeInvite(invite, this.deps.clock.now()));
    });
  }
}
