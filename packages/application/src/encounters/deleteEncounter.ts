import type { CampaignId, EncounterId, UserId } from '@dnd/domain';
import { EncounterNotFoundError } from '../errors';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForGameMaster } from './encounterAccess';

/** Löscht einen gespeicherten Kampf; ein abgerufener endet über „Kampf beenden“. */
export class DeleteEncounter {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly encounterId: EncounterId;
  }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, encounters }) => {
      const campaign = await loadCampaignForGameMaster(campaigns, input.campaignId, input.actorId);
      const encounter = await encounters.findById(input.encounterId);
      if (encounter === null || encounter.campaignId !== campaign.id || encounter.status !== 'preparing') {
        throw new EncounterNotFoundError(input.encounterId);
      }
      await encounters.delete(encounter.id);
    });
  }
}
