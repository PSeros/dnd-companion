import type { CampaignId, HomebrewEntry, HomebrewId, UserId } from '@dnd/domain';

export interface HomebrewRepository {
  findById(id: HomebrewId): Promise<HomebrewEntry | null>;
  findByOwner(ownerId: UserId): Promise<readonly HomebrewEntry[]>;
  /** Eigene Einträge und Einträge, die mit einem der Abenteuer geteilt sind */
  findVisible(viewer: {
    readonly userId: UserId;
    readonly campaignIds: readonly CampaignId[];
  }): Promise<readonly HomebrewEntry[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(entry: HomebrewEntry): Promise<void>;
  delete(id: HomebrewId): Promise<void>;
}
