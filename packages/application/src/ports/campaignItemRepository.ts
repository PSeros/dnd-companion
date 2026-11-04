import type { CampaignId, CampaignItem, CampaignItemId } from '@dnd/domain';

export interface CampaignItemRepository {
  findById(id: CampaignItemId): Promise<CampaignItem | null>;
  findByCampaign(campaignId: CampaignId): Promise<readonly CampaignItem[]>;
  /** Für Inventare: die Gegenstände, auf die sie verweisen – fehlende Kennungen werden übergangen */
  findByIds(ids: readonly CampaignItemId[]): Promise<readonly CampaignItem[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(item: CampaignItem): Promise<void>;
  delete(id: CampaignItemId): Promise<void>;
}
