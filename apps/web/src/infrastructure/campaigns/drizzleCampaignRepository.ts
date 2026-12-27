import { ConcurrentModificationError, type CampaignRepository } from '@dnd/application';
import {
  asCampaignId,
  asUserId,
  type Campaign,
  type CampaignId,
  DEFAULT_CAMPAIGN_RULES,
  type UserId,
} from '@dnd/domain';
import { and, eq, getTableColumns, inArray, type SQL, sql } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { campaignMembers, campaigns } from '../db/schema';

type CampaignRow = typeof campaigns.$inferSelect & { readonly members: readonly MemberJson[] };
type MemberRow = typeof campaignMembers.$inferSelect;

/** Mitglieder kommen als JSON aus derselben Abfrage; Zeitstempel sind darin Text. */
interface MemberJson {
  readonly userId: string;
  readonly role: MemberRow['role'];
  readonly joinedAt: string;
}

/** Ein Roundtrip statt zwei: Jede Abenteuer-Seite lädt das Abenteuer mehrmals. */
const withMembers = {
  ...getTableColumns(campaigns),
  members: sql<readonly MemberJson[]>`coalesce(
    json_agg(
      json_build_object(
        'userId', ${campaignMembers.userId},
        'role', ${campaignMembers.role},
        'joinedAt', ${campaignMembers.joinedAt}
      )
      order by ${campaignMembers.joinedAt}, ${campaignMembers.userId}
    ) filter (where ${campaignMembers.userId} is not null),
    '[]'::json
  )`,
};

export class DrizzleCampaignRepository implements CampaignRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: CampaignId): Promise<Campaign | null> {
    const [row] = await this.selectWithMembers(eq(campaigns.id, id));
    return row === undefined ? null : toCampaign(row);
  }

  async findByMember(userId: UserId): Promise<readonly Campaign[]> {
    const memberships = this.db
      .select({ campaignId: campaignMembers.campaignId })
      .from(campaignMembers)
      .where(eq(campaignMembers.userId, userId));
    const rows = await this.selectWithMembers(inArray(campaigns.id, memberships));
    return rows.map(toCampaign);
  }

  private selectWithMembers(where: SQL) {
    return this.db
      .select(withMembers)
      .from(campaigns)
      .leftJoin(campaignMembers, eq(campaignMembers.campaignId, campaigns.id))
      .where(where)
      .groupBy(campaigns.id);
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
      await this.db.insert(campaigns).values({ ...campaignColumns(campaign), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('Campaign', campaign.id) : error;
    }
  }

  private async updateCampaign(campaign: Campaign): Promise<void> {
    const updated = await this.db
      .update(campaigns)
      .set({ ...campaignColumns(campaign), version: campaign.version + 1 })
      .where(and(eq(campaigns.id, campaign.id), eq(campaigns.version, campaign.version)))
      .returning({ id: campaigns.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('Campaign', campaign.id);
    }
  }

  private async replaceMembers(campaign: Campaign): Promise<void> {
    await this.db.delete(campaignMembers).where(eq(campaignMembers.campaignId, campaign.id));
    await this.db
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

function toCampaign(row: CampaignRow): Campaign {
  return {
    id: asCampaignId(row.id),
    name: row.name,
    description: row.description,
    edition: row.edition,
    // Später hinzugekommene Regeln fehlen in älteren Zeilen und gelten dann mit ihrem Standard.
    rules: { ...DEFAULT_CAMPAIGN_RULES, ...row.rules },
    createdAt: row.createdAt,
    version: row.version,
    members: row.members.map((stored) => ({
      userId: asUserId(stored.userId),
      role: stored.role,
      joinedAt: new Date(stored.joinedAt),
    })),
  };
}
