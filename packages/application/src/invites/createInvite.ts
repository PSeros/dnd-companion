import {
  type AssignableRole,
  asInviteToken,
  assertMayInvite,
  type CampaignId,
  createInvite,
  type InviteToken,
  type UserId,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

export interface CreateInviteInput {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly role: AssignableRole;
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
      assertMayInvite(campaign, input.actorId, input.role);
      const invite = createInvite({
        token: asInviteToken(this.deps.ids.next()),
        campaignId: campaign.id,
        role: input.role,
        createdBy: input.actorId,
        createdAt: this.deps.clock.now(),
        expiresAt: this.expiryFor(input.validForDays),
        maxUses: input.maxUses,
      });
      await invites.save(invite);
      return { token: invite.token };
    });
  }

  private expiryFor(validForDays: number | null): Date | null {
    if (validForDays === null) {
      return null;
    }
    return new Date(this.deps.clock.now().getTime() + validForDays * MILLISECONDS_PER_DAY);
  }
}
