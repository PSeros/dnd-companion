import type { CampaignId, UserId } from '@dnd/domain';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForGameMaster } from './encounterAccess';

/** Beendet den abgerufenen Kampf: Die Leiste verschwindet bei allen, TP der Helden und die gespeicherte Fassung bleiben. */
export class EndEncounter {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, encounters, events }) => {
      const campaign = await loadCampaignForGameMaster(campaigns, input.campaignId, input.actorId);
      const encounter = await encounters.findLive(campaign.id);
      if (encounter === null) {
        return;
      }
      await encounters.delete(encounter.id);
      await events.clear(campaign.id);
      await events.record(campaign.id, { topics: 'everything' });
    });
  }
}
