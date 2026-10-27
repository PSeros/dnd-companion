import { asCampaignId, type CampaignId, createCampaign, type Edition, type UserId } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';

export interface CreateCampaignInput {
  readonly actorId: UserId;
  readonly name: string;
  readonly description: string;
  readonly edition: Edition;
}

export class CreateCampaign {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; ids: IdGenerator; clock: Clock }) {}

  async execute(input: CreateCampaignInput): Promise<{ readonly campaignId: CampaignId }> {
    const campaign = createCampaign({
      id: asCampaignId(this.deps.ids.next()),
      name: input.name,
      description: input.description,
      edition: input.edition,
      gameMasterId: input.actorId,
      createdAt: this.deps.clock.now(),
    });
    await this.deps.unitOfWork.run(({ campaigns }) => campaigns.save(campaign));
    return { campaignId: campaign.id };
  }
}
