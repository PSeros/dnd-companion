import { type CampaignId, type CampaignRole, type Edition, requireRole, type UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';

export interface CampaignSummary {
  readonly id: CampaignId;
  readonly name: string;
  readonly edition: Edition;
  readonly role: CampaignRole;
  readonly memberCount: number;
  readonly createdAt: Date;
}

export class ListMyCampaigns {
  constructor(private readonly deps: { unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId }): Promise<readonly CampaignSummary[]> {
    const campaigns = await this.deps.unitOfWork.read((repositories) =>
      repositories.campaigns.findByMember(input.actorId),
    );
    return campaigns
      .map((campaign) => ({
        id: campaign.id,
        name: campaign.name,
        edition: campaign.edition,
        role: requireRole(campaign, input.actorId),
        memberCount: campaign.members.length,
        createdAt: campaign.createdAt,
      }))
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
}
