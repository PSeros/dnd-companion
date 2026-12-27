import { type CampaignItemRepository, ConcurrentModificationError } from '@dnd/application';
import { asCampaignId, asCampaignItemId, type CampaignId, type CampaignItem, type CampaignItemId } from '@dnd/domain';
import { and, eq, inArray } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { campaignItems } from '../db/schema';
import { customItemWithDefaults } from '../characters/storedInventory';

type Row = typeof campaignItems.$inferSelect;

export class DrizzleCampaignItemRepository implements CampaignItemRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: CampaignItemId): Promise<CampaignItem | null> {
    const [row] = await this.db.select().from(campaignItems).where(eq(campaignItems.id, id));
    return row === undefined ? null : toCampaignItem(row);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly CampaignItem[]> {
    const rows = await this.db.select().from(campaignItems).where(eq(campaignItems.campaignId, campaignId));
    return rows.map(toCampaignItem);
  }

  async findByIds(ids: readonly CampaignItemId[]): Promise<readonly CampaignItem[]> {
    if (ids.length === 0) {
      return [];
    }
    const rows = await this.db
      .select()
      .from(campaignItems)
      .where(inArray(campaignItems.id, [...ids]));
    return rows.map(toCampaignItem);
  }

  async save(item: CampaignItem): Promise<void> {
    if (item.version === 0) {
      await this.insert(item);
    } else {
      await this.update(item);
    }
  }

  async delete(id: CampaignItemId): Promise<void> {
    await this.db.delete(campaignItems).where(eq(campaignItems.id, id));
  }

  private async insert(item: CampaignItem): Promise<void> {
    try {
      await this.db.insert(campaignItems).values({ ...columns(item), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('CampaignItem', item.id) : error;
    }
  }

  private async update(item: CampaignItem): Promise<void> {
    const updated = await this.db
      .update(campaignItems)
      .set({ ...columns(item), version: item.version + 1 })
      .where(and(eq(campaignItems.id, item.id), eq(campaignItems.version, item.version)))
      .returning({ id: campaignItems.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('CampaignItem', item.id);
    }
  }
}

function columns(item: CampaignItem) {
  return {
    id: item.id,
    campaignId: item.campaignId,
    edition: item.edition,
    name: item.item.name,
    visibility: item.visibility,
    item: item.item,
    updatedAt: item.updatedAt,
  };
}

function toCampaignItem(row: Row): CampaignItem {
  return {
    id: asCampaignItemId(row.id),
    campaignId: asCampaignId(row.campaignId),
    edition: row.edition,
    item: customItemWithDefaults(row.item),
    visibility: row.visibility,
    updatedAt: row.updatedAt,
    version: row.version,
  };
}
