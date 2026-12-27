import type { WikiImageRepository } from '@dnd/application';
import type { PortraitImage, WikiPageId } from '@dnd/domain';
import { eq } from 'drizzle-orm';
import type { QueryExecutor } from '../db/database';
import { wikiPageImages } from '../db/schema';

export class DrizzleWikiImageRepository implements WikiImageRepository {
  constructor(private readonly db: QueryExecutor) {}

  async find(pageId: WikiPageId): Promise<PortraitImage | null> {
    const [row] = await this.db.select().from(wikiPageImages).where(eq(wikiPageImages.pageId, pageId));
    return row === undefined ? null : { bytes: row.data, contentType: row.contentType };
  }

  async updatedAt(pageId: WikiPageId): Promise<Date | null> {
    const [row] = await this.db
      .select({ updatedAt: wikiPageImages.updatedAt })
      .from(wikiPageImages)
      .where(eq(wikiPageImages.pageId, pageId));
    return row?.updatedAt ?? null;
  }

  async save(pageId: WikiPageId, image: PortraitImage, updatedAt: Date): Promise<void> {
    const values = { pageId, contentType: image.contentType, data: image.bytes, updatedAt };
    await this.db
      .insert(wikiPageImages)
      .values(values)
      .onConflictDoUpdate({ target: wikiPageImages.pageId, set: values });
  }

  async delete(pageId: WikiPageId): Promise<void> {
    await this.db.delete(wikiPageImages).where(eq(wikiPageImages.pageId, pageId));
  }
}
