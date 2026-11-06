import type { CampaignId, WikiPage, WikiPageId } from '@dnd/domain';

export interface WikiPageRepository {
  findById(id: WikiPageId): Promise<WikiPage | null>;
  /** Alle Seiten samt Text: Baum, Backlinks und Linkauflösung rechnen darüber, gefiltert wird im Use Case. */
  findByCampaign(campaignId: CampaignId): Promise<readonly WikiPage[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(page: WikiPage): Promise<void>;
  delete(id: WikiPageId): Promise<void>;
}
