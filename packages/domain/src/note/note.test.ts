import { describe, expect, it } from 'vitest';
import type { Campaign } from '../campaign/campaign';
import { asCampaignId, asNoteId, asUserId } from '../shared/ids';
import { InvalidWikiContentError, SecretBlockNotAllowedError } from '../wiki/wikiContent';
import {
  canDeleteNote,
  createNote,
  type NoteContent,
  noteAsSeenBy,
  NotePermissionError,
  NoteTaskChangedError,
  noteWithRenamedLinks,
  reviseNote,
  withNotePinned,
  withNoteTask,
} from './note';

const MIRA = asUserId('mira');
const LYRA = asUserId('lyra');
const MORN = asUserId('morn');
const NOW = new Date('2026-11-06T12:00:00Z');
const LATER = new Date('2026-11-07T12:00:00Z');

const campaign = {
  id: asCampaignId('turm'),
  members: [
    { userId: MIRA, role: 'gm' },
    { userId: LYRA, role: 'player' },
    { userId: MORN, role: 'player' },
  ],
} as unknown as Campaign;

const content = (overrides: Partial<NoteContent> = {}): NoteContent => ({
  title: 'Einkauf',
  body: '- [ ] Seil',
  audience: { visibility: 'party', sharedWith: [] },
  ...overrides,
});

const noteBy = (actorId: typeof LYRA, overrides: Partial<NoteContent> = {}) =>
  createNote(campaign, { id: asNoteId('zettel'), actorId, content: content(overrides), now: NOW });

describe('createNote', () => {
  it('legt die Notiz ungepinnt und ohne überflüssige Leerzeichen im Titel an', () => {
    const note = noteBy(LYRA, { title: '  Einkauf ' });

    expect(note).toMatchObject({ title: 'Einkauf', authorId: LYRA, pinned: false, createdAt: NOW, version: 0 });
  });

  it.each([
    ['nur Titel', { title: 'Merksatz', body: '' }],
    ['nur Text', { title: '', body: 'Merksatz' }],
  ])('genügt mit %s', (_name, overrides) => {
    expect(() => noteBy(LYRA, overrides)).not.toThrow();
  });

  it('braucht Titel oder Text', () => {
    expect(() => noteBy(LYRA, { title: ' ', body: ' \n' })).toThrow(InvalidWikiContentError);
  });

  it('erlaubt Mitspielern keine Geheimblöcke', () => {
    expect(() => noteBy(LYRA, { body: '> [!sl]\n> Geheim' })).toThrow(SecretBlockNotAllowedError);
  });
});

describe('reviseNote', () => {
  it('übernimmt Titel, Text und Sichtbarkeit und lässt das Datum der Anlage stehen', () => {
    const revised = reviseNote(campaign, noteBy(LYRA), {
      actorId: LYRA,
      content: content({ title: 'Neu', body: 'Text', audience: { visibility: 'private', sharedWith: [] } }),
      now: LATER,
    });

    expect(revised).toMatchObject({
      title: 'Neu',
      body: 'Text',
      visibility: 'private',
      createdAt: NOW,
      updatedAt: LATER,
    });
  });

  it('bleibt dem Verfasser vorbehalten, auch gegenüber der Spielleitung', () => {
    expect(() => reviseNote(campaign, noteBy(LYRA), { actorId: MIRA, content: content(), now: LATER })).toThrow(
      NotePermissionError,
    );
  });
});

describe('withNotePinned', () => {
  it('heftet die Notiz des Verfassers an', () => {
    expect(withNotePinned(noteBy(LYRA), { actorId: LYRA, pinned: true, now: LATER }).pinned).toBe(true);
  });

  it('bleibt dem Verfasser vorbehalten', () => {
    expect(() => withNotePinned(noteBy(LYRA), { actorId: MORN, pinned: true, now: LATER })).toThrow(
      NotePermissionError,
    );
  });
});

describe('withNoteTask', () => {
  it('lässt jeden abhaken, nicht nur den Verfasser', () => {
    const ticked = withNoteTask(campaign, noteBy(LYRA), {
      actorId: MORN,
      task: { line: 1, text: '- [ ] Seil', checked: true },
      now: LATER,
    });

    expect(ticked).toMatchObject({ body: '- [x] Seil', updatedAt: LATER, createdAt: NOW });
  });

  it('zählt die Zeilen des gesehenen Textes und erhält dabei die Geheimblöcke', () => {
    const note = noteBy(MIRA, { body: '> [!sl]\n> Maren ist verkleidet\n\n- [ ] Seil' });

    const ticked = withNoteTask(campaign, note, {
      actorId: LYRA,
      task: { line: 1, text: '- [ ] Seil', checked: true },
      now: LATER,
    });

    expect(ticked.body).toBe('> [!sl]\n> Maren ist verkleidet\n\n- [x] Seil');
  });

  it('meldet, wenn die Aufgabe nicht mehr dort steht', () => {
    expect(() =>
      withNoteTask(campaign, noteBy(LYRA), {
        actorId: LYRA,
        task: { line: 1, text: '- [ ] Öl', checked: true },
        now: LATER,
      }),
    ).toThrow(NoteTaskChangedError);
  });
});

describe('canDeleteNote', () => {
  const PARTY = { visibility: 'party', sharedWith: [] } as const;
  const PRIVATE = { visibility: 'private', sharedWith: [] } as const;

  it.each([
    ['der Verfasser', PRIVATE, LYRA],
    ['die Spielleitung bei Notizen für die Gruppe', PARTY, MIRA],
  ])('erlaubt es %s', (_name, audience, userId) => {
    expect(canDeleteNote(campaign, noteBy(LYRA, { audience }), userId)).toBe(true);
  });

  it.each([
    ['der Spielleitung bei privaten Notizen', PRIVATE, MIRA],
    ['anderen Mitspielern', PARTY, MORN],
  ])('verbietet es %s', (_name, audience, userId) => {
    expect(canDeleteNote(campaign, noteBy(LYRA, { audience }), userId)).toBe(false);
  });
});

describe('noteAsSeenBy', () => {
  it('verbirgt private Notizen auch vor der Spielleitung', () => {
    const note = noteBy(LYRA, { audience: { visibility: 'private', sharedWith: [] } });

    expect(noteAsSeenBy(campaign, note, MIRA)).toBeNull();
  });

  it('zeigt Notizen allen Ausgewählten', () => {
    const note = noteBy(LYRA, { audience: { visibility: 'selected_users', sharedWith: [MIRA] } });

    expect(noteAsSeenBy(campaign, note, MIRA)?.id).toBe(note.id);
  });

  it('entfernt Geheimblöcke für Mitspieler', () => {
    const note = noteBy(MIRA, { body: 'Offen\n\n> [!sl]\n> Geheim' });

    expect(noteAsSeenBy(campaign, note, LYRA)?.body).not.toContain('Geheim');
  });
});

describe('noteWithRenamedLinks', () => {
  const rename = { rename: { from: 'Odalric', to: 'Odalric Fahl' }, now: LATER };

  it('folgt einer umbenannten Seite', () => {
    const note = noteBy(LYRA, { body: 'Wer ist [[Odalric]]?' });

    expect(noteWithRenamedLinks(note, rename)?.body).toBe('Wer ist [[Odalric Fahl]]?');
  });

  it('meldet, wenn es nichts umzuschreiben gibt', () => {
    expect(noteWithRenamedLinks(noteBy(LYRA), rename)).toBeNull();
  });
});
