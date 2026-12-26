import type { CampaignId, CharacterId, UserId } from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import type { UnitOfWork } from '../ports/unitOfWork';

export interface CampaignNavigation {
  /** Für den Hinweis „live“ neben „Kampf“ */
  readonly combatLive: boolean;
  /** Eigene Charaktere im Abenteuer: Mitspieler kommen direkt zu ihrem Bogen */
  readonly ownCharacterIds: readonly CharacterId[];
}

/** Läuft auf jeder Abenteuer-Seite und bei jedem Live-Abgleich: nur Status und IDs, keine ganzen Kämpfe und Bögen. */
export class GetCampaignNavigation {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<CampaignNavigation> {
    return this.deps.unitOfWork.run(async ({ campaigns, characters, encounters }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const status = await encounters.liveStatus(campaign.id);
      return {
        combatLive: status === 'running',
        ownCharacterIds: await characters.idsOwnedIn(campaign.id, input.actorId),
      };
    });
  }
}
