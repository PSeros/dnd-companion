import { asc, count, max } from 'drizzle-orm';
import type { Database } from '../../db/database';
import { contentPacks } from '../../db/schema';
import type { ContentPackStore } from './contentPackStore';
import type { PackFolder } from './parseContentPack';

export class DrizzleContentPackStore implements ContentPackStore {
  constructor(private readonly database: Database) {}

  async revision(): Promise<string> {
    const [row] = await this.database
      .select({ packs: count(), latest: max(contentPacks.uploadedAt) })
      .from(contentPacks);
    return `${row?.packs ?? 0}:${row?.latest?.toISOString() ?? ''}`;
  }

  async folders(): Promise<PackFolder[]> {
    const rows = await this.database.select().from(contentPacks).orderBy(asc(contentPacks.name));
    return rows.map(({ name, manifest, files }) => ({ name, manifest, files }));
  }

  /** Ersetzt alle Pakete auf einmal: Was im hochgeladenen Ordner fehlt, verschwindet auch aus der Instanz. */
  async replaceAll(folders: readonly PackFolder[], uploadedAt: Date): Promise<void> {
    await this.database.transaction(async (tx) => {
      await tx.delete(contentPacks);
      if (folders.length > 0) {
        await tx.insert(contentPacks).values(folders.map((folder) => ({ ...folder, uploadedAt })));
      }
    });
  }
}
