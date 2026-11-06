import {
  type Campaign,
  canDeleteNote,
  type Note,
  noteAsSeenBy,
  type NoteId,
  type UserId,
  type Visibility,
} from '@dnd/domain';
import type { UserSummary } from '../ports/userDirectory';

export interface NoteView {
  readonly id: NoteId;
  readonly title: string;
  readonly body: string;
  readonly pinned: boolean;
  readonly visibility: Visibility;
  readonly sharedWith: readonly UserId[];
  readonly authorId: UserId;
  readonly authorName: string | null;
  readonly createdAt: Date;
  /** Eigene Notizen ändert und pinnt nur ihr Verfasser. */
  readonly own: boolean;
  readonly canDelete: boolean;
  readonly version: number;
}

export function notesSeenBy(
  campaign: Campaign,
  input: {
    readonly notes: readonly Note[];
    readonly authors: readonly UserSummary[];
    readonly userId: UserId;
  },
): readonly NoteView[] {
  return input.notes.flatMap((note) => {
    const seen = noteAsSeenBy(campaign, note, input.userId);
    return seen === null ? [] : [noteView(campaign, seen, input)];
  });
}

function noteView(
  campaign: Campaign,
  note: Note,
  context: { readonly authors: readonly UserSummary[]; readonly userId: UserId },
): NoteView {
  return {
    id: note.id,
    title: note.title,
    body: note.body,
    pinned: note.pinned,
    visibility: note.visibility,
    sharedWith: note.sharedWith,
    authorId: note.authorId,
    authorName: context.authors.find((author) => author.id === note.authorId)?.displayName ?? null,
    createdAt: note.createdAt,
    own: note.authorId === context.userId,
    canDelete: canDeleteNote(campaign, note, context.userId),
    version: note.version,
  };
}
