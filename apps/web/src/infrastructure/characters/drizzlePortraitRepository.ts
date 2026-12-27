import type { PortraitRepository } from '@dnd/application';
import type { CharacterId, PortraitImage } from '@dnd/domain';
import { eq } from 'drizzle-orm';
import type { QueryExecutor } from '../db/database';
import { characterPortraits } from '../db/schema';

export class DrizzlePortraitRepository implements PortraitRepository {
  constructor(private readonly db: QueryExecutor) {}

  async find(characterId: CharacterId): Promise<PortraitImage | null> {
    const [row] = await this.db
      .select()
      .from(characterPortraits)
      .where(eq(characterPortraits.characterId, characterId));
    return row === undefined ? null : { bytes: row.data, contentType: row.contentType };
  }

  async save(characterId: CharacterId, image: PortraitImage): Promise<void> {
    const values = { characterId, contentType: image.contentType, data: image.bytes };
    await this.db
      .insert(characterPortraits)
      .values(values)
      .onConflictDoUpdate({ target: characterPortraits.characterId, set: values });
  }

  async delete(characterId: CharacterId): Promise<void> {
    await this.db.delete(characterPortraits).where(eq(characterPortraits.characterId, characterId));
  }
}
