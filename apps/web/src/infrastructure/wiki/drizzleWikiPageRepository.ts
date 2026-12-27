import { ConcurrentModificationError, type WikiPageOutline, type WikiPageRepository } from '@dnd/application';
import {
  asCampaignId,
  asUserId,
  asWikiPageId,
  asWikiTemplateId,
  type CampaignId,
  type WikiPage,
  type WikiPageId,
} from '@dnd/domain';
import { and, eq, inArray, or } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { mentionsInLink } from '../db/linkMention';
import { wikiPages, wikiTemplates } from '../db/schema';

type Row = typeof wikiPages.$inferSelect;

const OUTLINE_COLUMNS = {
  id: wikiPages.id,
  title: wikiPages.title,
  type: wikiPages.type,
  parentId: wikiPages.parentId,
  visibility: wikiPages.visibility,
  authorId: wikiPages.authorId,
  sharedWith: wikiPages.sharedWith,
};

export class DrizzleWikiPageRepository implements WikiPageRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: WikiPageId): Promise<WikiPage | null> {
    const [row] = await this.db.select().from(wikiPages).where(eq(wikiPages.id, id));
    return row === undefined ? null : toWikiPage(row);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly WikiPage[]> {
    const rows = await this.db.select().from(wikiPages).where(eq(wikiPages.campaignId, campaignId));
    return rows.map(toWikiPage);
  }

  async outlinesByCampaign(campaignId: CampaignId): Promise<readonly WikiPageOutline[]> {
    const rows = await this.db.select(OUTLINE_COLUMNS).from(wikiPages).where(eq(wikiPages.campaignId, campaignId));
    return rows.map(toOutline);
  }

  async findMentioning(campaignId: CampaignId, title: string): Promise<readonly WikiPage[]> {
    const mentioningTemplates = this.db
      .select({ id: wikiTemplates.id })
      .from(wikiTemplates)
      .where(and(eq(wikiTemplates.campaignId, campaignId), mentionsInLink(wikiTemplates.properties, title)));
    const mentioned = or(
      mentionsInLink(wikiPages.body, title),
      mentionsInLink(wikiPages.properties, title),
      inArray(wikiPages.templateId, mentioningTemplates),
    );
    const rows = await this.db
      .select()
      .from(wikiPages)
      .where(and(eq(wikiPages.campaignId, campaignId), mentioned));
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
    await this.db.delete(wikiPages).where(eq(wikiPages.id, id));
  }

  private async insert(page: WikiPage): Promise<void> {
    try {
      await this.db.insert(wikiPages).values({ ...columns(page), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('WikiPage', page.id) : error;
    }
  }

  private async update(page: WikiPage): Promise<void> {
    const updated = await this.db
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

function toOutline(row: Pick<Row, keyof typeof OUTLINE_COLUMNS>): WikiPageOutline {
  return {
    id: asWikiPageId(row.id),
    title: row.title,
    type: row.type,
    parentId: row.parentId === null ? null : asWikiPageId(row.parentId),
    visibility: row.visibility,
    authorId: asUserId(row.authorId),
    sharedWith: row.sharedWith,
  };
}

function toWikiPage(row: Row): WikiPage {
  return {
    ...toOutline(row),
    campaignId: asCampaignId(row.campaignId),
    templateId: row.templateId === null ? null : asWikiTemplateId(row.templateId),
    properties: row.properties,
    body: row.body,
    updatedAt: row.updatedAt,
    version: row.version,
  };
}
