import type { CampaignId, PlaySessionId, SessionContribution, SessionContributionId } from '@dnd/domain';

export interface SessionContributionRepository {
  findById(id: SessionContributionId): Promise<SessionContribution | null>;
  findBySession(sessionId: PlaySessionId): Promise<readonly SessionContribution[]>;
  findBySessions(sessionIds: readonly PlaySessionId[]): Promise<readonly SessionContribution[]>;
  /** Für Suche und Umbenennungen, die alle Beiträge eines Abenteuers durchsehen */
  findByCampaign(campaignId: CampaignId): Promise<readonly SessionContribution[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(contribution: SessionContribution): Promise<void>;
  delete(id: SessionContributionId): Promise<void>;
}
