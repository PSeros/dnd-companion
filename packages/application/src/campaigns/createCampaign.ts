import {
  asCampaignId,
  asWikiTemplateId,
  type CampaignId,
  createCampaign,
  defaultWikiTemplates,
  type Edition,
  type UserId,
} from '@dnd/domain';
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
    const templates = defaultWikiTemplates(campaign, {
      actorId: input.actorId,
      nextId: () => asWikiTemplateId(this.deps.ids.next()),
      now: this.deps.clock.now(),
    });
    await this.deps.unitOfWork.run(async ({ campaigns, wikiTemplates }) => {
      await campaigns.save(campaign);
      for (const template of templates) {
        await wikiTemplates.save(template);
      }
    });
    return { campaignId: campaign.id };
  }
}
