import type { UserDirectory, UserSummary } from '@dnd/application';
import { asUserId, type UserId } from '@dnd/domain';
import { inArray } from 'drizzle-orm';
import type { Database } from '../db/database';
import { user } from '../db/schema';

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
}
