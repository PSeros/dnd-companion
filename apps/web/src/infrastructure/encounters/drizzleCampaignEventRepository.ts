import type {
  CampaignEventRepository,
  CampaignNews,
  EncounterLogEntry,
  EventFeed,
  LiveNews,
  LiveTopics,
} from '@dnd/application';
import type { CampaignId, UserId } from '@dnd/domain';
import { desc, eq, gt, inArray, isNotNull, and, max } from 'drizzle-orm';
import type { Database, QueryExecutor } from '../db/database';
import { campaignEvents, campaignMembers } from '../db/schema';

const LOG_LIMIT = 200;

export class DrizzleCampaignEventRepository implements CampaignEventRepository {
  constructor(private readonly db: QueryExecutor) {}

  async record(campaignId: CampaignId, news: CampaignNews): Promise<void> {
    const topics = news.topics === 'everything' ? null : [...news.topics];
    const { entries = [] } = news;
    const rows = (entries.length === 0 ? [null] : entries).map((entry) => ({ campaignId, topics, entry }));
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

  async latestEventIdFor(userId: UserId): Promise<number> {
    const memberships = this.database
      .select({ campaignId: campaignMembers.campaignId })
      .from(campaignMembers)
      .where(eq(campaignMembers.userId, userId));
    const [row] = await this.database
      .select({ latest: max(campaignEvents.id) })
      .from(campaignEvents)
      .where(inArray(campaignEvents.campaignId, memberships));
    return row?.latest ?? 0;
  }

  async newsSince(campaignIds: readonly CampaignId[], after: number): Promise<LiveNews | null> {
    if (campaignIds.length === 0) {
      return null;
    }
    const rows = await this.database
      .select({ latest: max(campaignEvents.id), topics: campaignEvents.topics })
      .from(campaignEvents)
      .where(and(inArray(campaignEvents.campaignId, [...campaignIds]), gt(campaignEvents.id, after)))
      .groupBy(campaignEvents.topics);
    return rows.length === 0
      ? null
      : { id: Math.max(...rows.map(({ latest }) => latest ?? 0)), topics: mergedTopics(rows) };
  }
}

function mergedTopics(rows: readonly { readonly topics: Exclude<LiveTopics, 'everything'> | null }[]): LiveTopics {
  const known = rows.flatMap(({ topics }) => (topics === null ? [] : [topics]));
  return known.length < rows.length ? 'everything' : [...new Set(known.flat())];
}
