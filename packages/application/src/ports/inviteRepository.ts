import type { CampaignId, CampaignInvite, InviteToken } from '@dnd/domain';

export interface InviteRepository {
  findByToken(token: InviteToken): Promise<CampaignInvite | null>;
  findByCampaign(campaignId: CampaignId): Promise<readonly CampaignInvite[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(invite: CampaignInvite): Promise<void>;
}
