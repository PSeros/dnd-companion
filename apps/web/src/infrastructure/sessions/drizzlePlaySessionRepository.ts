import { ConcurrentModificationError, type PlaySessionRepository, type PlaySessionSummary } from '@dnd/application';
import { asCampaignId, asPlaySessionId, type CampaignId, type PlaySession, type PlaySessionId } from '@dnd/domain';
import { and, eq, inArray, or } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { mentionsInLink } from '../db/linkMention';
import { playSessions, sessionContributions } from '../db/schema';

type Row = typeof playSessions.$inferSelect;

const SUMMARY_COLUMNS = {
  id: playSessions.id,
  number: playSessions.number,
  title: playSessions.title,
  playedOn: playSessions.playedOn,
  inGameDay: playSessions.inGameDay,
};

export class DrizzlePlaySessionRepository implements PlaySessionRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: PlaySessionId): Promise<PlaySession | null> {
    const [row] = await this.db.select().from(playSessions).where(eq(playSessions.id, id));
    return row === undefined ? null : toPlaySession(row);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly PlaySession[]> {
    const rows = await this.db.select().from(playSessions).where(eq(playSessions.campaignId, campaignId));
    return rows.map(toPlaySession);
  }

  async summariesByCampaign(campaignId: CampaignId): Promise<readonly PlaySessionSummary[]> {
    const rows = await this.db
      .select(SUMMARY_COLUMNS)
      .from(playSessions)
      .where(eq(playSessions.campaignId, campaignId));
    return rows.map(toSummary);
  }

  async findMentioning(campaignId: CampaignId, title: string): Promise<readonly PlaySession[]> {
    const mentioningContributions = this.db
      .select({ sessionId: sessionContributions.sessionId })
      .from(sessionContributions)
      .where(and(eq(sessionContributions.campaignId, campaignId), mentionsInLink(sessionContributions.body, title)));
    const mentioned = or(
      mentionsInLink(playSessions.recap, title),
      mentionsInLink(playSessions.report, title),
      inArray(playSessions.id, mentioningContributions),
    );
    const rows = await this.db
      .select()
      .from(playSessions)
      .where(and(eq(playSessions.campaignId, campaignId), mentioned));
    return rows.map(toPlaySession);
  }

  async save(session: PlaySession): Promise<void> {
    if (session.version === 0) {
      await this.insert(session);
    } else {
      await this.update(session);
    }
  }

  async delete(id: PlaySessionId): Promise<void> {
    await this.db.delete(playSessions).where(eq(playSessions.id, id));
  }

  private async insert(session: PlaySession): Promise<void> {
    try {
      await this.db.insert(playSessions).values({ ...columns(session), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('PlaySession', session.id) : error;
    }
  }

  private async update(session: PlaySession): Promise<void> {
    const updated = await this.db
      .update(playSessions)
      .set({ ...columns(session), version: session.version + 1 })
      .where(and(eq(playSessions.id, session.id), eq(playSessions.version, session.version)))
      .returning({ id: playSessions.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('PlaySession', session.id);
    }
  }
}

function columns(session: PlaySession) {
  return {
    id: session.id,
    campaignId: session.campaignId,
    number: session.number,
    title: session.title,
    playedOn: session.playedOn,
    inGameDay: session.inGameDay,
    heroIds: session.heroIds,
    recap: session.recap,
    report: session.report,
    updatedAt: session.updatedAt,
  };
}

function toSummary(row: Pick<Row, keyof typeof SUMMARY_COLUMNS>): PlaySessionSummary {
  return {
    id: asPlaySessionId(row.id),
    number: row.number,
    title: row.title,
    playedOn: row.playedOn,
    inGameDay: row.inGameDay,
  };
}

function toPlaySession(row: Row): PlaySession {
  return {
    ...toSummary(row),
    campaignId: asCampaignId(row.campaignId),
    heroIds: row.heroIds,
    recap: row.recap,
    report: row.report,
    updatedAt: row.updatedAt,
    version: row.version,
  };
}
