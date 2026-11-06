import { ConcurrentModificationError, type WikiPageRepository } from '@dnd/application';
import {
  asCampaignId,
  asUserId,
  asWikiPageId,
  asWikiTemplateId,
  type CampaignId,
  type WikiPage,
  type WikiPageId,
} from '@dnd/domain';
import { and, eq } from 'drizzle-orm';
import { isUniqueViolation, type Transaction } from '../db/database';
import { wikiPages } from '../db/schema';

type Row = typeof wikiPages.$inferSelect;

export class DrizzleWikiPageRepository implements WikiPageRepository {
  constructor(private readonly tx: Transaction) {}

  async findById(id: WikiPageId): Promise<WikiPage | null> {
    const [row] = await this.tx.select().from(wikiPages).where(eq(wikiPages.id, id));
    return row === undefined ? null : toWikiPage(row);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly WikiPage[]> {
    const rows = await this.tx.select().from(wikiPages).where(eq(wikiPages.campaignId, campaignId));
    return rows.map(toWikiPage);
  }

  async save(page: WikiPage): Promise<void> {
    if (page.version === 0) {
      await this.insert(page);
    } else {
      await this.update(page);
    }
  }

  async delete(id: WikiPageId): Promise<void> {
    await this.tx.delete(wikiPages).where(eq(wikiPages.id, id));
  }

  private async insert(page: WikiPage): Promise<void> {
    try {
      await this.tx.insert(wikiPages).values({ ...columns(page), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('WikiPage', page.id) : error;
    }
  }

  private async update(page: WikiPage): Promise<void> {
    const updated = await this.tx
      .update(wikiPages)
      .set({ ...columns(page), version: page.version + 1 })
      .where(and(eq(wikiPages.id, page.id), eq(wikiPages.version, page.version)))
      .returning({ id: wikiPages.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('WikiPage', page.id);
    }
  }
}

function columns(page: WikiPage) {
  return {
    id: page.id,
    campaignId: page.campaignId,
    authorId: page.authorId,
    title: page.title,
    type: page.type,
    parentId: page.parentId,
    templateId: page.templateId,
    properties: page.properties,
    body: page.body,
    visibility: page.visibility,
    sharedWith: page.sharedWith,
    updatedAt: page.updatedAt,
  };
}

function toWikiPage(row: Row): WikiPage {
  return {
    id: asWikiPageId(row.id),
    campaignId: asCampaignId(row.campaignId),
    authorId: asUserId(row.authorId),
    title: row.title,
    type: row.type,
    parentId: row.parentId === null ? null : asWikiPageId(row.parentId),
    templateId: row.templateId === null ? null : asWikiTemplateId(row.templateId),
    properties: row.properties,
    body: row.body,
    visibility: row.visibility,
    sharedWith: row.sharedWith,
    updatedAt: row.updatedAt,
    version: row.version,
  };
}
