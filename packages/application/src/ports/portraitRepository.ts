import type { CharacterId, PortraitImage } from '@dnd/domain';

/** Charakterbilder getrennt vom Charakter: Listen laden so keine Bilddaten mit. */
export interface PortraitRepository {
  find(characterId: CharacterId): Promise<PortraitImage | null>;
  save(characterId: CharacterId, image: PortraitImage): Promise<void>;
  delete(characterId: CharacterId): Promise<void>;
}
