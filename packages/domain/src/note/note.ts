import { type Campaign, memberIdsOf, requireRole } from '../campaign/campaign';
import { type TaskChange, withTaskChecked } from '../content/taskLines';
import { type Audience, type AudienceChoice, isVisibleTo, validAudience } from '../content/visibility';
import { renameWikilinks } from '../content/wikilinks';
import type { CampaignId, NoteId, UserId } from '../shared/ids';
import {
  bodyAfterEdit,
  bodySeenBy,
  InvalidWikiContentError,
  MAX_WIKI_TITLE_LENGTH,
  newBody,
} from '../wiki/wikiContent';

/** Ein Zettel auf der Pinnwand: Titel oder Text genügt, sichtbar macht ihn sein Verfasser. */
export interface Note extends Audience {
  readonly id: NoteId;
  readonly campaignId: CampaignId;
  readonly title: string;
  readonly body: string;
  readonly pinned: boolean;
  /** Bestimmt die Reihenfolge; ein gesetztes Häkchen soll den Zettel nicht verschieben. */
  readonly createdAt: Date;
  readonly updatedAt: Date;
  /** Für optimistisches Locking – wird ausschließlich von Repositories erhöht. */
  readonly version: number;
}

export interface NoteContent {
  readonly title: string;
  readonly body: string;
  readonly audience: AudienceChoice;
}

export class NotePermissionError extends Error {
  constructor() {
    super('Eine Notiz ändert nur, wer sie geschrieben hat');
    this.name = 'NotePermissionError';
  }
}

/** An der Stelle steht nicht mehr die Aufgabe, die der Benutzer abhaken wollte. */
export class NoteTaskChangedError extends Error {
  constructor() {
    super('Die Aufgabe hat sich inzwischen geändert');
    this.name = 'NoteTaskChangedError';
  }
}

export function createNote(
  campaign: Campaign,
  draft: {
    readonly id: NoteId;
    readonly actorId: UserId;
    readonly content: NoteContent;
    readonly now: Date;
  },
): Note {
  const role = requireRole(campaign, draft.actorId);
  const { title, body, audience } = draft.content;
  return {
    id: draft.id,
    campaignId: campaign.id,
    authorId: draft.actorId,
    ...validAudience(audience, { memberIds: memberIdsOf(campaign), authorId: draft.actorId }),
    ...filled({ title, body: newBody(role, body) }),
    pinned: false,
    createdAt: draft.now,
    updatedAt: draft.now,
    version: 0,
  };
}

export function reviseNote(
  campaign: Campaign,
  note: Note,
  draft: { readonly actorId: UserId; readonly content: NoteContent; readonly now: Date },
): Note {
  assertAuthor(note, draft.actorId);
  const { title, body, audience } = draft.content;
  return {
    ...note,
    ...validAudience(audience, { memberIds: memberIdsOf(campaign), authorId: note.authorId }),
    ...filled({
      title,
      body: bodyAfterEdit(requireRole(campaign, draft.actorId), { stored: note.body, edited: body }),
    }),
    updatedAt: draft.now,
  };
}

export function withNotePinned(
  note: Note,
  change: { readonly actorId: UserId; readonly pinned: boolean; readonly now: Date },
): Note {
  assertAuthor(note, change.actorId);
  return { ...note, pinned: change.pinned, updatedAt: change.now };
}

/** Abhaken darf jeder, der die Notiz sieht. Die Zeile bezieht sich auf den Text, den er sieht, also ohne Geheimblöcke. */
export function withNoteTask(
  campaign: Campaign,
  note: Note,
  change: { readonly actorId: UserId; readonly task: TaskChange; readonly now: Date },
): Note {
  const role = requireRole(campaign, change.actorId);
  const edited = withTaskChecked(bodySeenBy(role, note.body), change.task);
  if (edited === null) {
    throw new NoteTaskChangedError();
  }
  return { ...note, body: bodyAfterEdit(role, { stored: note.body, edited }), updatedAt: change.now };
}

/** Löschen darf der Verfasser und bei Notizen für die Gruppe auch die Spielleitung. */
export function canDeleteNote(campaign: Campaign, note: Note, userId: UserId): boolean {
  return note.authorId === userId || (requireRole(campaign, userId) === 'gm' && note.visibility === 'party');
}

/** null = verborgen. Auch die Spielleitung sieht Privates nur, wenn sie ausgewählt wurde. */
export function noteAsSeenBy(campaign: Campaign, note: Note, userId: UserId): Note | null {
  if (!isVisibleTo(note, userId)) {
    return null;
  }
  return { ...note, body: bodySeenBy(requireRole(campaign, userId), note.body) };
}

/** Ändert die Links einer Notiz nach einer Umbenennung; null, wenn sie nichts davon enthält. */
export function noteWithRenamedLinks(
  note: Note,
  change: { readonly rename: { readonly from: string; readonly to: string }; readonly now: Date },
): Note | null {
  const body = renameWikilinks(note.body, change.rename);
  return body === note.body ? null : { ...note, body, updatedAt: change.now };
}

function assertAuthor(note: Note, userId: UserId): void {
  if (note.authorId !== userId) {
    throw new NotePermissionError();
  }
}

function filled(content: { readonly title: string; readonly body: string }): {
  readonly title: string;
  readonly body: string;
} {
  const title = content.title.trim();
  if (title.length > MAX_WIKI_TITLE_LENGTH) {
    throw new InvalidWikiContentError('Titel');
  }
  if (title === '' && content.body.trim() === '') {
    throw new InvalidWikiContentError('Notiz ohne Inhalt');
  }
  return { title, body: content.body };
}
