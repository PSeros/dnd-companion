import type { NoteView } from '@dnd/application';
import { asNoteId, asUserId } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { NO_FILTER, type NoteFilter, noteAuthors, notesOnBoard } from './noteBoard';

const MIRA = asUserId('mira');
const LYRA = asUserId('lyra');

const aNote = (title: string, overrides: Partial<NoteView> = {}): NoteView => ({
  id: asNoteId(title),
  title,
  body: '',
  pinned: false,
  visibility: 'party',
  sharedWith: [],
  authorId: LYRA,
  authorName: 'Lyra',
  createdAt: new Date('2026-11-01T12:00:00Z'),
  own: false,
  canDelete: false,
  version: 1,
  ...overrides,
});

const titles = (notes: readonly NoteView[], filter: Partial<NoteFilter> = {}, gmUserId: string | null = null) =>
  notesOnBoard(notes, { filter: { ...NO_FILTER, ...filter }, gmUserId }).map((note) => note.title);

describe('notesOnBoard', () => {
  const older = aNote('Älter', { createdAt: new Date('2026-11-01T12:00:00Z') });
  const newer = aNote('Neuer', { createdAt: new Date('2026-11-02T12:00:00Z') });

  it('zeigt ohne Filter die neuesten zuerst', () => {
    expect(titles([older, newer])).toEqual(['Neuer', 'Älter']);
  });

  it('sortiert auf Wunsch die ältesten zuerst', () => {
    expect(titles([newer, older], { sort: 'oldest' })).toEqual(['Älter', 'Neuer']);
  });

  it('sortiert nach Titel mit deutschen Umlauten', () => {
    const zebra = aNote('Zebra');

    expect(titles([zebra, newer, older], { sort: 'title' })).toEqual(['Älter', 'Neuer', 'Zebra']);
  });

  it('nimmt für Notizen ohne Titel den Text', () => {
    const untitled = aNote('', { body: 'Merksatz' });

    expect(notesOnBoard([newer, untitled], { filter: { ...NO_FILTER, sort: 'title' }, gmUserId: null })[0]).toBe(
      untitled,
    );
  });

  it.each(['newest', 'oldest', 'title'] as const)('lässt Angepinntes bei „%s“ vorn', (sort) => {
    const pinned = aNote('Zuletzt', { pinned: true, createdAt: new Date('2026-10-30T12:00:00Z') });

    expect(titles([older, pinned, newer], { sort })[0]).toBe('Zuletzt');
  });

  it('sucht in Titel und Text, ohne auf Groß- und Kleinschreibung zu achten', () => {
    const inBody = aNote('Einkauf', { body: 'Ein SEIL für Lyra' });

    expect(titles([older, inBody], { query: 'seil' })).toEqual(['Einkauf']);
    expect(titles([older, inBody], { query: ' einkauf ' })).toEqual(['Einkauf']);
  });

  it('findet mehrere Wörter in beliebiger Reihenfolge und ohne Rücksicht auf Umlaute', () => {
    const list = aNote('Einkauf', { body: 'Öl und Seil' });

    expect(titles([older, list], { query: 'seil ol' })).toEqual(['Einkauf']);
  });

  it('filtert nach Verfasser', () => {
    const fromMira = aNote('Von Mira', { authorId: MIRA });

    expect(titles([older, fromMira], { author: MIRA })).toEqual(['Von Mira']);
  });

  it('kennt „Privat + SL“ als eigene Sichtbarkeit', () => {
    const toGm = aNote('An die SL', { visibility: 'selected_users', sharedWith: [MIRA] });
    const toOthers = aNote('Ausgewählt', { visibility: 'selected_users', sharedWith: [LYRA] });

    expect(titles([toGm, toOthers, older], { audience: 'private_with_gm' }, MIRA)).toEqual(['An die SL']);
    expect(titles([toGm, toOthers, older], { audience: 'selected_users' }, MIRA)).toEqual(['Ausgewählt']);
  });
});

describe('noteAuthors', () => {
  it('nennt jeden einmal, sich selbst zuerst, dann nach Namen', () => {
    const notes = [
      aNote('1', { authorId: asUserId('thorin'), authorName: 'Thorin' }),
      aNote('2', { authorId: LYRA, authorName: 'Lyra' }),
      aNote('3', { authorId: asUserId('thorin'), authorName: 'Thorin' }),
      aNote('4', { authorId: MIRA, authorName: 'Mira', own: true }),
    ];

    expect(noteAuthors(notes).map((author) => author.name)).toEqual(['Mira', 'Lyra', 'Thorin']);
  });
});
