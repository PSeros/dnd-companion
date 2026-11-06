import type { AccountSummary, UserDirectory, UserSummary } from '@dnd/application';
import { asUserId, type UserId } from '@dnd/domain';
import { asc, count, eq, inArray } from 'drizzle-orm';
import type { Database } from '../db/database';
import { campaignMembers, user } from '../db/schema';

/** Die Kennung entscheidet, falls zwei Konten im selben Moment entstanden sind: Der Admin bleibt derselbe. */
const OLDEST_FIRST = [asc(user.createdAt), asc(user.id)];

export class DrizzleUserDirectory implements UserDirectory {
  constructor(private readonly database: Database) {}

  async findByIds(ids: readonly UserId[]): Promise<readonly UserSummary[]> {
    if (ids.length === 0) {
      return [];
    }
    const rows = await this.database
      .select({ id: user.id, name: user.name })
      .from(user)
      .where(inArray(user.id, [...ids]));
    return rows.map((row) => ({ id: asUserId(row.id), displayName: row.name }));
  }

  async hasAnyUser(): Promise<boolean> {
    const rows = await this.database.select({ id: user.id }).from(user).limit(1);
    return rows.length > 0;
  }

  async oldestUserId(): Promise<UserId | null> {
    const [oldest] = await this.database
      .select({ id: user.id })
      .from(user)
      .orderBy(...OLDEST_FIRST)
      .limit(1);
    return oldest === undefined ? null : asUserId(oldest.id);
  }

  async listAccounts(): Promise<readonly AccountSummary[]> {
    const rows = await this.database
      .select({
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        campaignCount: count(campaignMembers.campaignId),
      })
      .from(user)
      .leftJoin(campaignMembers, eq(campaignMembers.userId, user.id))
      .groupBy(user.id)
      .orderBy(...OLDEST_FIRST);
    return rows.map((row) => ({
      id: asUserId(row.id),
      displayName: row.name,
      email: row.email,
      createdAt: row.createdAt,
      campaignCount: row.campaignCount,
    }));
  }
}
