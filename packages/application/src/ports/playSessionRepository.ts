import type { CampaignId, PlaySession, PlaySessionId } from '@dnd/domain';

export interface PlaySessionRepository {
  findById(id: PlaySessionId): Promise<PlaySession | null>;
  findByCampaign(campaignId: CampaignId): Promise<readonly PlaySession[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError bei veralteter `version` oder vergebener Nummer. */
  save(session: PlaySession): Promise<void>;
  delete(id: PlaySessionId): Promise<void>;
}
