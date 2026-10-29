import type { PortraitRepository } from '@dnd/application';
import type { CharacterId, PortraitImage } from '@dnd/domain';
import { eq } from 'drizzle-orm';
import type { Transaction } from '../db/database';
import { characterPortraits } from '../db/schema';

export class DrizzlePortraitRepository implements PortraitRepository {
  constructor(private readonly tx: Transaction) {}

  async find(characterId: CharacterId): Promise<PortraitImage | null> {
    const [row] = await this.tx
      .select()
      .from(characterPortraits)
      .where(eq(characterPortraits.characterId, characterId));
    return row === undefined ? null : { bytes: row.data, contentType: row.contentType };
  }

  async save(characterId: CharacterId, image: PortraitImage): Promise<void> {
    const values = { characterId, contentType: image.contentType, data: image.bytes };
    await this.tx
      .insert(characterPortraits)
      .values(values)
      .onConflictDoUpdate({ target: characterPortraits.characterId, set: values });
  }

  async delete(characterId: CharacterId): Promise<void> {
    await this.tx.delete(characterPortraits).where(eq(characterPortraits.characterId, characterId));
  }
}
