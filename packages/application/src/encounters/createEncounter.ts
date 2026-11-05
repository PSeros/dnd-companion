import { asEncounterId, type CampaignId, type EncounterId, newEncounter, type UserId } from '@dnd/domain';
import type { IdGenerator } from '../ports/idGenerator';
import type { UnitOfWork } from '../ports/unitOfWork';
import { loadCampaignForGameMaster } from './encounterAccess';

/** Legt einen gespeicherten Kampf an: Die Spielleitung bereitet ihn vor und ruft ihn ab, wenn es so weit ist. */
export class CreateEncounter {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly ids: IdGenerator }) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly name: string;
  }): Promise<EncounterId> {
    return this.deps.unitOfWork.run(async ({ campaigns, encounters }) => {
      const campaign = await loadCampaignForGameMaster(campaigns, input.campaignId, input.actorId);
      const encounter = newEncounter({
        id: asEncounterId(this.deps.ids.next()),
        campaignId: campaign.id,
        name: input.name,
      });
      await encounters.save(encounter);
      return encounter.id;
    });
  }
}
