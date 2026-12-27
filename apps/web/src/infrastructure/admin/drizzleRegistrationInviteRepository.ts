import { ConcurrentModificationError, type RegistrationInviteRepository } from '@dnd/application';
import { asInviteToken, asUserId, type InviteToken, type RegistrationInvite } from '@dnd/domain';
import { and, eq } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { registrationInvites } from '../db/schema';

type InviteRow = typeof registrationInvites.$inferSelect;

export class DrizzleRegistrationInviteRepository implements RegistrationInviteRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findByToken(token: InviteToken): Promise<RegistrationInvite | null> {
    const [row] = await this.db.select().from(registrationInvites).where(eq(registrationInvites.token, token));
    return row === undefined ? null : toInvite(row);
  }

  async findAll(): Promise<readonly RegistrationInvite[]> {
    const rows = await this.db.select().from(registrationInvites);
    return rows.map(toInvite);
  }

  async save(invite: RegistrationInvite): Promise<void> {
    if (invite.version === 0) {
      await this.insert(invite);
    } else {
      await this.update(invite);
    }
  }

  private async insert(invite: RegistrationInvite): Promise<void> {
    try {
      await this.db.insert(registrationInvites).values({ ...invite, version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('RegistrationInvite', invite.token) : error;
    }
  }

  private async update(invite: RegistrationInvite): Promise<void> {
    const updated = await this.db
      .update(registrationInvites)
      .set({ ...invite, version: invite.version + 1 })
      .where(and(eq(registrationInvites.token, invite.token), eq(registrationInvites.version, invite.version)))
      .returning({ token: registrationInvites.token });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('RegistrationInvite', invite.token);
    }
  }
}

function toInvite(row: InviteRow): RegistrationInvite {
  return {
    token: asInviteToken(row.token),
    createdBy: asUserId(row.createdBy),
    createdAt: row.createdAt,
    expiresAt: row.expiresAt,
    maxUses: row.maxUses,
    uses: row.uses,
    revokedAt: row.revokedAt,
    version: row.version,
  };
}
