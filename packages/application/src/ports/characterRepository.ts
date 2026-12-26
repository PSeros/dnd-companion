import type { CampaignId, Character, CharacterId, UserId } from '@dnd/domain';

export type CharacterName = Pick<Character, 'id' | 'name'>;

export interface CharacterRepository {
  findById(id: CharacterId): Promise<Character | null>;
  findByOwner(ownerId: UserId): Promise<readonly Character[]>;
  /** Die Charaktere, die in diesem Abenteuer spielen */
  findByCampaign(campaignId: CampaignId): Promise<readonly Character[]>;
  namesByCampaign(campaignId: CampaignId): Promise<readonly CharacterName[]>;
  /** Nur die IDs der Charaktere, die diesem Benutzer gehören und in diesem Abenteuer spielen */
  idsOwnedIn(campaignId: CampaignId, ownerId: UserId): Promise<readonly CharacterId[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(character: Character): Promise<void>;
  delete(id: CharacterId): Promise<void>;
}
