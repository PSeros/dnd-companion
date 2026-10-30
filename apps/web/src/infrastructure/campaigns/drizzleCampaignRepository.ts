import { ConcurrentModificationError, type CampaignRepository } from '@dnd/application';
import {
  asCampaignId,
  asUserId,
  type Campaign,
  type CampaignId,
  DEFAULT_CAMPAIGN_RULES,
  type UserId,
} from '@dnd/domain';
import { and, eq, inArray } from 'drizzle-orm';
import { isUniqueViolation, type Transaction } from '../db/database';
import { campaignMembers, campaigns } from '../db/schema';

type CampaignRow = typeof campaigns.$inferSelect;
type MemberRow = typeof campaignMembers.$inferSelect;

export class DrizzleCampaignRepository implements CampaignRepository {
  constructor(private readonly tx: Transaction) {}

  async findById(id: CampaignId): Promise<Campaign | null> {
    const [row] = await this.tx.select().from(campaigns).where(eq(campaigns.id, id));
    if (row === undefined) {
      return null;
    }
    const members = await this.tx.select().from(campaignMembers).where(eq(campaignMembers.campaignId, id));
    return toCampaign(row, members);
  }

  async findByMember(userId: UserId): Promise<readonly Campaign[]> {
    const memberships = this.tx
      .select({ campaignId: campaignMembers.campaignId })
      .from(campaignMembers)
      .where(eq(campaignMembers.userId, userId));
    const rows = await this.tx.select().from(campaigns).where(inArray(campaigns.id, memberships));
    if (rows.length === 0) {
      return [];
    }
    const members = await this.tx
      .select()
      .from(campaignMembers)
      .where(
        inArray(
          campaignMembers.campaignId,
          rows.map((row) => row.id),
        ),
      );
    return rows.map((row) =>
      toCampaign(
        row,
        members.filter((member) => member.campaignId === row.id),
      ),
    );
  }

  async save(campaign: Campaign): Promise<void> {
    if (campaign.version === 0) {
      await this.insertCampaign(campaign);
    } else {
      await this.updateCampaign(campaign);
    }
    await this.replaceMembers(campaign);
  }

  private async insertCampaign(campaign: Campaign): Promise<void> {
    try {
      await this.tx.insert(campaigns).values({ ...campaignColumns(campaign), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('Campaign', campaign.id) : error;
    }
  }

  private async updateCampaign(campaign: Campaign): Promise<void> {
    const updated = await this.tx
      .update(campaigns)
      .set({ ...campaignColumns(campaign), version: campaign.version + 1 })
      .where(and(eq(campaigns.id, campaign.id), eq(campaigns.version, campaign.version)))
      .returning({ id: campaigns.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('Campaign', campaign.id);
    }
  }

  private async replaceMembers(campaign: Campaign): Promise<void> {
    await this.tx.delete(campaignMembers).where(eq(campaignMembers.campaignId, campaign.id));
    await this.tx
      .insert(campaignMembers)
      .values(campaign.members.map((member) => ({ campaignId: campaign.id, ...member })));
  }
}

function campaignColumns(campaign: Campaign) {
  return {
    id: campaign.id,
    name: campaign.name,
    description: campaign.description,
    edition: campaign.edition,
    rules: campaign.rules,
    createdAt: campaign.createdAt,
  };
}

function toCampaign(row: CampaignRow, members: readonly MemberRow[]): Campaign {
  return {
    id: asCampaignId(row.id),
    name: row.name,
    description: row.description,
    edition: row.edition,
    // Später hinzugekommene Regeln fehlen in älteren Zeilen und gelten dann mit ihrem Standard.
    rules: { ...DEFAULT_CAMPAIGN_RULES, ...row.rules },
    createdAt: row.createdAt,
    version: row.version,
    members: members.map((member) => ({
      userId: asUserId(member.userId),
      role: member.role,
      joinedAt: member.joinedAt,
    })),
  };
}
