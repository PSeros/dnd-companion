import type { CampaignId, WikiTemplate, WikiTemplateId } from '@dnd/domain';

export interface WikiTemplateRepository {
  findById(id: WikiTemplateId): Promise<WikiTemplate | null>;
  findByCampaign(campaignId: CampaignId): Promise<readonly WikiTemplate[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(template: WikiTemplate): Promise<void>;
  delete(id: WikiTemplateId): Promise<void>;
}
