import type { NoteView } from '@dnd/application';
import { type AudienceOption, audienceOptionOf } from '../wiki/audienceOption';

export const NOTE_SORTS = ['newest', 'oldest', 'title'] as const;
export type NoteSort = (typeof NOTE_SORTS)[number];

export const ALL = 'all';

export interface NoteFilter {
  readonly query: string;
  /** Kennung des Verfassers oder `ALL` */
  readonly author: string;
  readonly audience: AudienceOption | typeof ALL;
  readonly sort: NoteSort;
}

export const NO_FILTER: NoteFilter = { query: '', author: ALL, audience: ALL, sort: 'newest' };

export interface NoteAuthor {
  readonly id: string;
  readonly name: string | null;
  readonly own: boolean;
}

/** Was nach Suche und Filtern übrig bleibt; Angepinntes steht immer vorn. */
export function notesOnBoard(
  notes: readonly NoteView[],
  context: { readonly filter: NoteFilter; readonly gmUserId: string | null },
): readonly NoteView[] {
  const { filter, gmUserId } = context;
  return notes
    .filter(
      (note) =>
        matchesQuery(note, filter.query) &&
        (filter.author === ALL || note.authorId === filter.author) &&
        (filter.audience === ALL || audienceOptionOf(note, gmUserId) === filter.audience),
    )
    .toSorted((a, b) => Number(b.pinned) - Number(a.pinned) || compare(a, b, filter.sort));
}

/** Jeder Verfasser einmal: erst man selbst, dann die anderen nach Namen. */
export function noteAuthors(notes: readonly NoteView[]): readonly NoteAuthor[] {
  const authors = new Map(
    notes.map((note) => [note.authorId, { id: note.authorId, name: note.authorName, own: note.own }]),
  );
  return [...authors.values()].toSorted(
    (a, b) => Number(b.own) - Number(a.own) || (a.name ?? '').localeCompare(b.name ?? '', 'de'),
  );
}

function matchesQuery(note: NoteView, query: string): boolean {
  const needle = query.trim().toLocaleLowerCase('de');
  return `${note.title}\n${note.body}`.toLocaleLowerCase('de').includes(needle);
}

function compare(a: NoteView, b: NoteView, sort: NoteSort): number {
  if (sort === 'title') {
    return (a.title || a.body).localeCompare(b.title || b.body, 'de');
  }
  const age = a.createdAt.getTime() - b.createdAt.getTime();
  return sort === 'oldest' ? age : -age;
}
