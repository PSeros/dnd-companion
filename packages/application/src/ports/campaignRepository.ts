import type { Campaign, CampaignId, UserId } from '@dnd/domain';

export interface CampaignRepository {
  findById(id: CampaignId): Promise<Campaign | null>;
  findByMember(userId: UserId): Promise<readonly Campaign[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(campaign: Campaign): Promise<void>;
}
