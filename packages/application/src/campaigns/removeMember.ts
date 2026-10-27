import { type CampaignId, removeMember, type UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForMember } from './loadCampaignForMember';

export interface RemoveMemberInput {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  /** Gleich actorId bedeutet: Abenteuer verlassen. */
  readonly memberId: UserId;
}

export class RemoveMember {
  constructor(private readonly deps: { unitOfWork: UnitOfWork }) {}

  async execute(input: RemoveMemberInput): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      await campaigns.save(removeMember(campaign, input));
    });
  }
}
