import { type AssignableRole, type CampaignId, changeMemberRole, type UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForMember } from './loadCampaignForMember';

export interface ChangeMemberRoleInput {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly memberId: UserId;
  readonly role: AssignableRole;
}

export class ChangeMemberRole {
  constructor(private readonly deps: { unitOfWork: UnitOfWork }) {}

  async execute(input: ChangeMemberRoleInput): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      await campaigns.save(changeMemberRole(campaign, input));
    });
  }
}
