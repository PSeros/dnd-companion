import { type CampaignId, changeCampaignDetails, type UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForMember } from './loadCampaignForMember';

/** Name und Beschreibung des Abenteuers; nur die Spielleitung darf sie ändern. */
export class UpdateCampaignDetails {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly name: string;
    readonly description: string;
  }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      await campaigns.save(changeCampaignDetails(campaign, input));
    });
  }
}
