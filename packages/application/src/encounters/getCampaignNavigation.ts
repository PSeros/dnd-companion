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
    return this.deps.unitOfWork.read(async ({ campaigns, characters, encounters }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const [status, ownCharacterIds] = await Promise.all([
        encounters.liveStatus(campaign.id),
        characters.idsOwnedIn(campaign.id, input.actorId),
      ]);
      return { combatLive: status === 'running', ownCharacterIds };
    });
  }
}
