import { ConcurrentModificationError, type PasswordResetLinkRepository } from '@dnd/application';
import { asPasswordResetToken, asUserId, type PasswordResetLink, type PasswordResetToken } from '@dnd/domain';
import { and, eq } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { passwordResetLinks } from '../db/schema';

type LinkRow = typeof passwordResetLinks.$inferSelect;

export class DrizzlePasswordResetLinkRepository implements PasswordResetLinkRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findByToken(token: PasswordResetToken): Promise<PasswordResetLink | null> {
    const [row] = await this.db.select().from(passwordResetLinks).where(eq(passwordResetLinks.token, token));
    return row === undefined ? null : toLink(row);
  }

  async findAll(): Promise<readonly PasswordResetLink[]> {
    const rows = await this.db.select().from(passwordResetLinks);
    return rows.map(toLink);
  }

  async save(link: PasswordResetLink): Promise<void> {
    if (link.version === 0) {
      await this.insert(link);
    } else {
      await this.update(link);
    }
  }

  private async insert(link: PasswordResetLink): Promise<void> {
    try {
      await this.db.insert(passwordResetLinks).values({ ...toRow(link), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('PasswordResetLink', link.token) : error;
    }
  }

  private async update(link: PasswordResetLink): Promise<void> {
    const updated = await this.db
      .update(passwordResetLinks)
      .set({ ...toRow(link), version: link.version + 1 })
      .where(and(eq(passwordResetLinks.token, link.token), eq(passwordResetLinks.version, link.version)))
      .returning({ token: passwordResetLinks.token });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('PasswordResetLink', link.token);
    }
  }
}

/** `maxUses` steht nicht in der Tabelle: Ein Passwort-Link gilt immer genau einmal. */
function toRow(link: PasswordResetLink): Omit<LinkRow, 'version'> {
  return {
    token: link.token,
    userId: link.userId,
    createdAt: link.createdAt,
    expiresAt: link.expiresAt,
    uses: link.uses,
    revokedAt: link.revokedAt,
  };
}

function toLink(row: LinkRow): PasswordResetLink {
  return {
    token: asPasswordResetToken(row.token),
    userId: asUserId(row.userId),
    createdAt: row.createdAt,
    expiresAt: row.expiresAt,
    maxUses: 1,
    uses: row.uses,
    revokedAt: row.revokedAt,
    version: row.version,
  };
}
