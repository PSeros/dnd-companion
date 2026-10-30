import type { CampaignId, Character, CharacterId, UserId } from '@dnd/domain';

export interface CharacterRepository {
  findById(id: CharacterId): Promise<Character | null>;
  findByOwner(ownerId: UserId): Promise<readonly Character[]>;
  /** Die Charaktere, die in diesem Abenteuer spielen */
  findByCampaign(campaignId: CampaignId): Promise<readonly Character[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(character: Character): Promise<void>;
  delete(id: CharacterId): Promise<void>;
}
