import { ConcurrentModificationError, type SessionContributionRepository } from '@dnd/application';
import {
  asCampaignId,
  asPlaySessionId,
  asSessionContributionId,
  asUserId,
  type CampaignId,
  type PlaySessionId,
  type SessionContribution,
  type SessionContributionId,
} from '@dnd/domain';
import { and, asc, eq, inArray } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { sessionContributions } from '../db/schema';

type Row = typeof sessionContributions.$inferSelect;

export class DrizzleSessionContributionRepository implements SessionContributionRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: SessionContributionId): Promise<SessionContribution | null> {
    const [row] = await this.db.select().from(sessionContributions).where(eq(sessionContributions.id, id));
    return row === undefined ? null : toContribution(row);
  }

  async findBySession(sessionId: PlaySessionId): Promise<readonly SessionContribution[]> {
    return this.findBySessions([sessionId]);
  }

  async findBySessions(sessionIds: readonly PlaySessionId[]): Promise<readonly SessionContribution[]> {
    const rows = await this.db
      .select()
      .from(sessionContributions)
      .where(inArray(sessionContributions.sessionId, sessionIds))
      .orderBy(asc(sessionContributions.createdAt));
    return rows.map(toContribution);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly SessionContribution[]> {
    const rows = await this.db
      .select()
      .from(sessionContributions)
      .where(eq(sessionContributions.campaignId, campaignId));
    return rows.map(toContribution);
  }

  async save(contribution: SessionContribution): Promise<void> {
    if (contribution.version === 0) {
      await this.insert(contribution);
    } else {
      await this.update(contribution);
    }
  }

  async delete(id: SessionContributionId): Promise<void> {
    await this.db.delete(sessionContributions).where(eq(sessionContributions.id, id));
  }

  private async insert(contribution: SessionContribution): Promise<void> {
    try {
      await this.db.insert(sessionContributions).values({ ...columns(contribution), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('SessionContribution', contribution.id) : error;
    }
  }

  private async update(contribution: SessionContribution): Promise<void> {
    const updated = await this.db
      .update(sessionContributions)
      .set({ ...columns(contribution), version: contribution.version + 1 })
      .where(and(eq(sessionContributions.id, contribution.id), eq(sessionContributions.version, contribution.version)))
      .returning({ id: sessionContributions.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('SessionContribution', contribution.id);
    }
  }
}

function columns(contribution: SessionContribution) {
  return {
    id: contribution.id,
    campaignId: contribution.campaignId,
    sessionId: contribution.sessionId,
    authorId: contribution.authorId,
    body: contribution.body,
    visibility: contribution.visibility,
    sharedWith: contribution.sharedWith,
    updatedAt: contribution.updatedAt,
  };
}

function toContribution(row: Row): SessionContribution {
  return {
    id: asSessionContributionId(row.id),
    campaignId: asCampaignId(row.campaignId),
    sessionId: asPlaySessionId(row.sessionId),
    authorId: asUserId(row.authorId),
    body: row.body,
    visibility: row.visibility,
    sharedWith: row.sharedWith,
    updatedAt: row.updatedAt,
    version: row.version,
  };
}
