import { addMember, type CampaignId, type InviteToken, redeemInvite, roleOf, type UserId } from '@dnd/domain';
import { InviteNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadInvite } from './loadInvite';

export interface AcceptInviteResult {
  readonly campaignId: CampaignId;
  /** false, wenn der Benutzer schon Mitglied war – dann wird keine Nutzung verbraucht. */
  readonly joined: boolean;
}

export class AcceptInvite {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; clock: Clock }) {}

  async execute(input: { readonly actorId: UserId; readonly token: InviteToken }): Promise<AcceptInviteResult> {
    const now = this.deps.clock.now();
    return this.deps.unitOfWork.run(async ({ campaigns, invites }) => {
      const invite = await loadInvite(invites, input.token);
      const campaign = await campaigns.findById(invite.campaignId);
      if (campaign === null) {
        throw new InviteNotFoundError();
      }
      if (roleOf(campaign, input.actorId) !== undefined) {
        return { campaignId: campaign.id, joined: false };
      }
      await invites.save(redeemInvite(invite, now));
      await campaigns.save(addMember(campaign, { userId: input.actorId, role: invite.role, joinedAt: now }));
      return { campaignId: campaign.id, joined: true };
    });
  }
}
