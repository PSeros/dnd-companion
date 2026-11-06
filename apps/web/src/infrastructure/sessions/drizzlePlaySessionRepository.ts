import { ConcurrentModificationError, type PlaySessionRepository } from '@dnd/application';
import { asCampaignId, asPlaySessionId, type CampaignId, type PlaySession, type PlaySessionId } from '@dnd/domain';
import { and, eq } from 'drizzle-orm';
import { isUniqueViolation, type Transaction } from '../db/database';
import { playSessions } from '../db/schema';

type Row = typeof playSessions.$inferSelect;

export class DrizzlePlaySessionRepository implements PlaySessionRepository {
  constructor(private readonly tx: Transaction) {}

  async findById(id: PlaySessionId): Promise<PlaySession | null> {
    const [row] = await this.tx.select().from(playSessions).where(eq(playSessions.id, id));
    return row === undefined ? null : toPlaySession(row);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly PlaySession[]> {
    const rows = await this.tx.select().from(playSessions).where(eq(playSessions.campaignId, campaignId));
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
    await this.tx.delete(playSessions).where(eq(playSessions.id, id));
  }

  private async insert(session: PlaySession): Promise<void> {
    try {
      await this.tx.insert(playSessions).values({ ...columns(session), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('PlaySession', session.id) : error;
    }
  }

  private async update(session: PlaySession): Promise<void> {
    const updated = await this.tx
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

function toPlaySession(row: Row): PlaySession {
  return {
    id: asPlaySessionId(row.id),
    campaignId: asCampaignId(row.campaignId),
    number: row.number,
    title: row.title,
    playedOn: row.playedOn,
    inGameDay: row.inGameDay,
    heroIds: row.heroIds,
    recap: row.recap,
    report: row.report,
    updatedAt: row.updatedAt,
    version: row.version,
  };
}
