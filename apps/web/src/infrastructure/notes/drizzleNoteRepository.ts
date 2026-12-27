import { ConcurrentModificationError, type NoteRepository } from '@dnd/application';
import { asCampaignId, asNoteId, asUserId, type CampaignId, type Note, type NoteId } from '@dnd/domain';
import { and, eq } from 'drizzle-orm';
import { isUniqueViolation, type QueryExecutor } from '../db/database';
import { notes } from '../db/schema';

type Row = typeof notes.$inferSelect;

export class DrizzleNoteRepository implements NoteRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findById(id: NoteId): Promise<Note | null> {
    const [row] = await this.db.select().from(notes).where(eq(notes.id, id));
    return row === undefined ? null : toNote(row);
  }

  async findByCampaign(campaignId: CampaignId): Promise<readonly Note[]> {
    const rows = await this.db.select().from(notes).where(eq(notes.campaignId, campaignId));
    return rows.map(toNote);
  }

  async save(note: Note): Promise<void> {
    if (note.version === 0) {
      await this.insert(note);
    } else {
      await this.update(note);
    }
  }

  async delete(id: NoteId): Promise<void> {
    await this.db.delete(notes).where(eq(notes.id, id));
  }

  private async insert(note: Note): Promise<void> {
    try {
      await this.db.insert(notes).values({ ...columns(note), version: 1 });
    } catch (error) {
      throw isUniqueViolation(error) ? new ConcurrentModificationError('Note', note.id) : error;
    }
  }

  private async update(note: Note): Promise<void> {
    const updated = await this.db
      .update(notes)
      .set({ ...columns(note), version: note.version + 1 })
      .where(and(eq(notes.id, note.id), eq(notes.version, note.version)))
      .returning({ id: notes.id });
    if (updated.length === 0) {
      throw new ConcurrentModificationError('Note', note.id);
    }
  }
}

function columns(note: Note) {
  return {
    id: note.id,
    campaignId: note.campaignId,
    authorId: note.authorId,
    title: note.title,
    body: note.body,
    pinned: note.pinned,
    visibility: note.visibility,
    sharedWith: note.sharedWith,
    createdAt: note.createdAt,
    updatedAt: note.updatedAt,
  };
}

function toNote(row: Row): Note {
  return {
    id: asNoteId(row.id),
    campaignId: asCampaignId(row.campaignId),
    authorId: asUserId(row.authorId),
    title: row.title,
    body: row.body,
    pinned: row.pinned,
    visibility: row.visibility,
    sharedWith: row.sharedWith,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    version: row.version,
  };
}
