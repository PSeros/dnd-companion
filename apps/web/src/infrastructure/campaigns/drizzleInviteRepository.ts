import { ConcurrentModificationError, type InviteRepository } from '@dnd/application';
import {
  asCampaignId,
  asInviteToken,
  asUserId,
  type CampaignId,
  type CampaignInvite,
  type InviteToken,
  isAssignableRole,
} from '@dnd/domain';
import { and, eq } from 'drizzle-orm';
import { isUniqueViolation, type Transaction } from '../db/database';
import { campaignInvites } from '../db/schema';

type InviteRow = typeof campaignInvites.$inferSelect;

export class DrizzleInviteRepository implements InviteRepository {
  constructor(private readonly tx: Transaction) {}

  async findByToken(token: InviteToken): Promise<CampaignInvite | null> {
    const [row] = await this.tx.select().from(campaignInvites).where(eq(campaignInvites.token, token));
    return row === undefined ? null : toInvite(row);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly CampaignInvite[]> {
    const rows = await this.tx.select().from(campaignInvites).where(eq(campaignInvites.campaignId, campaignId));
    return rows.map(toInvite);
  }

  async save(invite: CampaignInvite): Promise<void> {
    if (invite.version === 0) {
      await this.insert(invite);
    } else {
      await this.update(invite);
    }
  }

  private async insert(invite: CampaignInvite): Promise<void> {
    try {
      await this.tx.insert(campaignInvites).values({ ...invite, version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('CampaignInvite', invite.token) : error;
    }
  }

  private async update(invite: CampaignInvite): Promise<void> {
    const updated = await this.tx
      .update(campaignInvites)
      .set({ ...invite, version: invite.version + 1 })
      .where(and(eq(campaignInvites.token, invite.token), eq(campaignInvites.version, invite.version)))
      .returning({ token: campaignInvites.token });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('CampaignInvite', invite.token);
    }
  }
}

function toInvite(row: InviteRow): CampaignInvite {
  if (!isAssignableRole(row.role)) {
    throw new Error(`Einladung ${row.token} hat eine unzulässige Rolle: ${row.role}`);
  }
  return {
    token: asInviteToken(row.token),
    campaignId: asCampaignId(row.campaignId),
    role: row.role,
    createdBy: asUserId(row.createdBy),
    createdAt: row.createdAt,
    expiresAt: row.expiresAt,
    maxUses: row.maxUses,
    uses: row.uses,
    revokedAt: row.revokedAt,
    version: row.version,
  };
}
