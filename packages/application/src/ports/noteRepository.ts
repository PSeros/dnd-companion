import type { CampaignId, Note, NoteId } from '@dnd/domain';

export interface NoteRepository {
  findById(id: NoteId): Promise<Note | null>;
  findByCampaign(campaignId: CampaignId): Promise<readonly Note[]>;
  /** Legt an oder aktualisiert; wirft ConcurrentModificationError, wenn `version` veraltet ist. */
  save(note: Note): Promise<void>;
  delete(id: NoteId): Promise<void>;
}
