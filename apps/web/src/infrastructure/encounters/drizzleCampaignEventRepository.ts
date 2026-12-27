import type { CampaignEventRepository, EncounterLogEntry, EventFeed } from '@dnd/application';
import type { CampaignId } from '@dnd/domain';
import { desc, eq, inArray, isNotNull, and, max } from 'drizzle-orm';
import type { Database, QueryExecutor } from '../db/database';
import { campaignEvents } from '../db/schema';

const LOG_LIMIT = 200;

export class DrizzleCampaignEventRepository implements CampaignEventRepository {
  constructor(private readonly db: QueryExecutor) {}

  async record(campaignId: CampaignId, entries: readonly EncounterLogEntry[]): Promise<void> {
    const rows = entries.length === 0 ? [{ campaignId, entry: null }] : entries.map((entry) => ({ campaignId, entry }));
    await this.db.insert(campaignEvents).values(rows);
  }

  async log(campaignId: CampaignId): Promise<readonly EncounterLogEntry[]> {
    const rows = await this.db
      .select({ entry: campaignEvents.entry })
      .from(campaignEvents)
      .where(and(eq(campaignEvents.campaignId, campaignId), isNotNull(campaignEvents.entry)))
      .orderBy(desc(campaignEvents.id))
      .limit(LOG_LIMIT);
    return rows.flatMap((row) => (row.entry === null ? [] : [row.entry]));
  }

  async clear(campaignId: CampaignId): Promise<void> {
    await this.db.delete(campaignEvents).where(eq(campaignEvents.campaignId, campaignId));
  }
}

export class DrizzleEventFeed implements EventFeed {
  constructor(private readonly database: Database) {}

  async latestEventId(campaignIds: readonly CampaignId[]): Promise<number> {
    if (campaignIds.length === 0) {
      return 0;
    }
    const [row] = await this.database
      .select({ latest: max(campaignEvents.id) })
      .from(campaignEvents)
      .where(inArray(campaignEvents.campaignId, [...campaignIds]));
    return row?.latest ?? 0;
  }
}
