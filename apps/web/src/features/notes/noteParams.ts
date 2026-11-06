import { asNoteId, type NoteId } from '@dnd/domain';
import { z } from 'zod';

/** Kennungen aus Aktionen sind ungeprüfte Eingaben. */
export function parseNoteId(id: string): NoteId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asNoteId(parsed.data) : null;
}

export const NOTE_QUERY_PARAM = 'suche';

export const notesHref = (campaignId: string): string => `/campaigns/${campaignId}/notes`;

/** Öffnet die Pinnwand mit vorbelegter Suche. */
export const notesWithQueryHref = (campaignId: string, query: string): string =>
  `${notesHref(campaignId)}?${NOTE_QUERY_PARAM}=${encodeURIComponent(query)}`;
