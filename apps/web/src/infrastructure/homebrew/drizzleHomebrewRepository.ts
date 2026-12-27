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
import { and, eq, getTableColumns, inArray, or, type SQL, sql } from 'drizzle-orm';
import { customItemWithDefaults } from '../characters/storedInventory';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { homebrewEntries, homebrewShares } from '../db/schema';

type EntryRow = typeof homebrewEntries.$inferSelect & { readonly sharedWith: readonly string[] };

/** Die Freigaben kommen als JSON aus derselben Abfrage. */
const withShares = {
  ...getTableColumns(homebrewEntries),
  sharedWith: sql<readonly string[]>`coalesce(
    json_agg(${homebrewShares.campaignId}) filter (where ${homebrewShares.campaignId} is not null),
    '[]'::json
  )`,
};

export class DrizzleHomebrewRepository implements HomebrewRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: HomebrewId): Promise<HomebrewEntry | null> {
    const [entry] = await this.selectWithShares(eq(homebrewEntries.id, id));
    return entry ?? null;
  }

  async findByIds(ids: readonly HomebrewId[]): Promise<readonly HomebrewEntry[]> {
    return ids.length === 0 ? [] : this.selectWithShares(inArray(homebrewEntries.id, [...ids]));
  }

  async findByOwner(ownerId: UserId): Promise<readonly HomebrewEntry[]> {
    return this.selectWithShares(eq(homebrewEntries.ownerId, ownerId));
  }

  async findVisible(viewers: {
    readonly ownerIds: readonly UserId[];
    readonly campaignIds: readonly CampaignId[];
  }): Promise<readonly HomebrewEntry[]> {
    const shared = this.db
      .select({ entryId: homebrewShares.entryId })
      .from(homebrewShares)
      .where(inArray(homebrewShares.campaignId, [...viewers.campaignIds]));
    return this.selectWithShares(
      or(inArray(homebrewEntries.ownerId, [...viewers.ownerIds]), inArray(homebrewEntries.id, shared)),
    );
  }

  private async selectWithShares(where: SQL | undefined): Promise<HomebrewEntry[]> {
    const rows = await this.db
      .select(withShares)
      .from(homebrewEntries)
      .leftJoin(homebrewShares, eq(homebrewShares.entryId, homebrewEntries.id))
      .where(where)
      .groupBy(homebrewEntries.id);
    return rows.map(toEntry);
  }

  async save(entry: HomebrewEntry): Promise<void> {
    if (entry.version === 0) {
      await this.insert(entry);
    } else {
      await this.update(entry);
    }
    await this.db.delete(homebrewShares).where(eq(homebrewShares.entryId, entry.id));
    if (entry.sharedWith.length > 0) {
      await this.db
        .insert(homebrewShares)
        .values(entry.sharedWith.map((campaignId) => ({ entryId: entry.id, campaignId })));
    }
  }

  async delete(id: HomebrewId): Promise<void> {
    await this.db.delete(homebrewEntries).where(eq(homebrewEntries.id, id));
  }

  private async insert(entry: HomebrewEntry): Promise<void> {
    try {
      await this.db.insert(homebrewEntries).values({ ...columns(entry), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('HomebrewEntry', entry.id) : error;
    }
  }

  private async update(entry: HomebrewEntry): Promise<void> {
    const updated = await this.db
      .update(homebrewEntries)
      .set({ ...columns(entry), version: entry.version + 1 })
      .where(and(eq(homebrewEntries.id, entry.id), eq(homebrewEntries.version, entry.version)))
      .returning({ id: homebrewEntries.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('HomebrewEntry', entry.id);
    }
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

function toEntry(row: EntryRow): HomebrewEntry {
  return {
    id: asHomebrewId(row.id),
    ownerId: asUserId(row.ownerId),
    edition: row.edition,
    content: contentWithDefaults(row.content),
    sharedWith: row.sharedWith.map(asCampaignId),
    updatedAt: row.updatedAt,
    version: row.version,
  };
}

/** Gegenstände von früher kannten nur passive `changes` und Ladungen als Höchstzahl. */
function contentWithDefaults(content: HomebrewContent): HomebrewContent {
  return content.kind === 'item' ? { ...content, item: customItemWithDefaults(content.item) } : content;
}
