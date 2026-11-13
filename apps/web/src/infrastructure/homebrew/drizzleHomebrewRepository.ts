import { ConcurrentModificationError, type HomebrewRepository } from '@dnd/application';
import {
  asCampaignId,
  asHomebrewId,
  asUserId,
  type CampaignId,
  type HomebrewContent,
  type HomebrewEntry,
  type HomebrewId,
  homebrewName,
  type UserId,
} from '@dnd/domain';
import { and, eq, inArray, or } from 'drizzle-orm';
import { customItemWithDefaults } from '../characters/storedInventory';
import { isUniqueViolation, type Transaction } from '../db/database';
import { homebrewEntries, homebrewShares } from '../db/schema';

type EntryRow = typeof homebrewEntries.$inferSelect;
type ShareRow = typeof homebrewShares.$inferSelect;

export class DrizzleHomebrewRepository implements HomebrewRepository {
  constructor(private readonly tx: Transaction) {}

  async findById(id: HomebrewId): Promise<HomebrewEntry | null> {
    const [entry] = await this.withShares(
      await this.tx.select().from(homebrewEntries).where(eq(homebrewEntries.id, id)),
    );
    return entry ?? null;
  }

  async findByOwner(ownerId: UserId): Promise<readonly HomebrewEntry[]> {
    return this.withShares(await this.tx.select().from(homebrewEntries).where(eq(homebrewEntries.ownerId, ownerId)));
  }

  async findVisible(viewer: {
    readonly userId: UserId;
    readonly campaignIds: readonly CampaignId[];
  }): Promise<readonly HomebrewEntry[]> {
    const shared = this.tx
      .select({ entryId: homebrewShares.entryId })
      .from(homebrewShares)
      .where(inArray(homebrewShares.campaignId, [...viewer.campaignIds]));
    const rows = await this.tx
      .select()
      .from(homebrewEntries)
      .where(
        viewer.campaignIds.length === 0
          ? eq(homebrewEntries.ownerId, viewer.userId)
          : or(eq(homebrewEntries.ownerId, viewer.userId), inArray(homebrewEntries.id, shared)),
      );
    return this.withShares(rows);
  }

  async save(entry: HomebrewEntry): Promise<void> {
    if (entry.version === 0) {
      await this.insert(entry);
    } else {
      await this.update(entry);
    }
    await this.tx.delete(homebrewShares).where(eq(homebrewShares.entryId, entry.id));
    if (entry.sharedWith.length > 0) {
      await this.tx
        .insert(homebrewShares)
        .values(entry.sharedWith.map((campaignId) => ({ entryId: entry.id, campaignId })));
    }
  }

  async delete(id: HomebrewId): Promise<void> {
    await this.tx.delete(homebrewEntries).where(eq(homebrewEntries.id, id));
  }

  private async insert(entry: HomebrewEntry): Promise<void> {
    try {
      await this.tx.insert(homebrewEntries).values({ ...columns(entry), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('HomebrewEntry', entry.id) : error;
    }
  }

  private async update(entry: HomebrewEntry): Promise<void> {
    const updated = await this.tx
      .update(homebrewEntries)
      .set({ ...columns(entry), version: entry.version + 1 })
      .where(and(eq(homebrewEntries.id, entry.id), eq(homebrewEntries.version, entry.version)))
      .returning({ id: homebrewEntries.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('HomebrewEntry', entry.id);
    }
  }

  private async withShares(rows: readonly EntryRow[]): Promise<HomebrewEntry[]> {
    if (rows.length === 0) {
      return [];
    }
    const shares = await this.tx
      .select()
      .from(homebrewShares)
      .where(
        inArray(
          homebrewShares.entryId,
          rows.map((row) => row.id),
        ),
      );
    return rows.map((row) => toEntry(row, shares));
  }
}

function columns(entry: HomebrewEntry) {
  return {
    id: entry.id,
    ownerId: entry.ownerId,
    kind: entry.content.kind,
    edition: entry.edition,
    name: homebrewName(entry),
    content: entry.content,
    updatedAt: entry.updatedAt,
  };
}

function toEntry(row: EntryRow, shares: readonly ShareRow[]): HomebrewEntry {
  return {
    id: asHomebrewId(row.id),
    ownerId: asUserId(row.ownerId),
    edition: row.edition,
    content: contentWithDefaults(row.content),
    sharedWith: shares.filter((share) => share.entryId === row.id).map((share) => asCampaignId(share.campaignId)),
    updatedAt: row.updatedAt,
    version: row.version,
  };
}

/** Gegenstände von früher kannten nur passive `changes` und Ladungen als Höchstzahl. */
function contentWithDefaults(content: HomebrewContent): HomebrewContent {
  return content.kind === 'item' ? { ...content, item: customItemWithDefaults(content.item) } : content;
}
