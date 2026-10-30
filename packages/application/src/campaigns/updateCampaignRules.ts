import { type CampaignId, type CampaignRules, changeCampaignRules, type UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForMember } from './loadCampaignForMember';

/** Optionale Regeln wie die Traglast; nur die Spielleitung darf sie ändern. */
export class UpdateCampaignRules {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly rules: CampaignRules;
  }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      await campaigns.save(changeCampaignRules(campaign, { actorId: input.actorId, rules: input.rules }));
    });
  }
}
