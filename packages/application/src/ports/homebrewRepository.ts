import type { CampaignId, HomebrewEntry, HomebrewId, UserId } from '@dnd/domain';

export interface HomebrewRepository {
  findById(id: HomebrewId): Promise<HomebrewEntry | null>;
  /** Unbekannte Kennungen fehlen im Ergebnis. */
  findByIds(ids: readonly HomebrewId[]): Promise<readonly HomebrewEntry[]>;
  findByOwner(ownerId: UserId): Promise<readonly HomebrewEntry[]>;
  /** Einträge dieser Besitzer und Einträge, die mit einem der Abenteuer geteilt sind */
  findVisible(viewers: {
    readonly ownerIds: readonly UserId[];
    readonly campaignIds: readonly CampaignId[];
  }): Promise<readonly HomebrewEntry[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(entry: HomebrewEntry): Promise<void>;
  delete(id: HomebrewId): Promise<void>;
}
