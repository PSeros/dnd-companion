import { asNoteId, type NoteId } from '@dnd/domain';
import { z } from 'zod';

/** Kennungen aus Aktionen sind ungeprüfte Eingaben. */
export function parseNoteId(id: string): NoteId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asNoteId(parsed.data) : null;
}

export const notesHref = (campaignId: string): string => `/campaigns/${campaignId}/notes`;
