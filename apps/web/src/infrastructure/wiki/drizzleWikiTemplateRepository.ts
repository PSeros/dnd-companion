import { ConcurrentModificationError, type WikiTemplateRepository } from '@dnd/application';
import { asCampaignId, asWikiTemplateId, type CampaignId, type WikiTemplate, type WikiTemplateId } from '@dnd/domain';
import { and, eq } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { wikiTemplates } from '../db/schema';

type Row = typeof wikiTemplates.$inferSelect;

export class DrizzleWikiTemplateRepository implements WikiTemplateRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: WikiTemplateId): Promise<WikiTemplate | null> {
    const [row] = await this.db.select().from(wikiTemplates).where(eq(wikiTemplates.id, id));
    return row === undefined ? null : toWikiTemplate(row);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly WikiTemplate[]> {
    const rows = await this.db.select().from(wikiTemplates).where(eq(wikiTemplates.campaignId, campaignId));
    return rows.map(toWikiTemplate);
  }

  async save(template: WikiTemplate): Promise<void> {
    if (template.version === 0) {
      await this.insert(template);
    } else {
      await this.update(template);
    }
  }

  async delete(id: WikiTemplateId): Promise<void> {
    await this.db.delete(wikiTemplates).where(eq(wikiTemplates.id, id));
  }

  private async insert(template: WikiTemplate): Promise<void> {
    try {
      await this.db.insert(wikiTemplates).values({ ...columns(template), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('WikiTemplate', template.id) : error;
    }
  }

  private async update(template: WikiTemplate): Promise<void> {
    const updated = await this.db
      .update(wikiTemplates)
      .set({ ...columns(template), version: template.version + 1 })
      .where(and(eq(wikiTemplates.id, template.id), eq(wikiTemplates.version, template.version)))
      .returning({ id: wikiTemplates.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('WikiTemplate', template.id);
    }
  }
}

function columns(template: WikiTemplate) {
  return {
    id: template.id,
    campaignId: template.campaignId,
    name: template.name,
    pageType: template.pageType,
    properties: template.properties,
    body: template.body,
    updatedAt: template.updatedAt,
  };
}

function toWikiTemplate(row: Row): WikiTemplate {
  return {
    id: asWikiTemplateId(row.id),
    campaignId: asCampaignId(row.campaignId),
    name: row.name,
    pageType: row.pageType,
    properties: row.properties,
    body: row.body,
    updatedAt: row.updatedAt,
    version: row.version,
  };
}
