import { type AudienceChoice, type NoteContent, NotePermissionError, NoteTaskChangedError } from '@dnd/domain';
import { NotesTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { ConcurrentModificationError, NoteNotFoundError } from '../errors';

const PARTY: AudienceChoice = { visibility: 'party', sharedWith: [] };
const PRIVATE: AudienceChoice = { visibility: 'private', sharedWith: [] };

const content = (overrides: Partial<NoteContent> = {}): NoteContent => ({
  title: 'Einkauf',
  body: '- [ ] Seil\n- [ ] Öl',
  audience: PARTY,
  ...overrides,
});

/** Mira leitet, Lyra und Morn spielen mit; Lyra hat eine Notiz für die Gruppe geschrieben. */
async function aTable() {
  const bed = new NotesTestbed();
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  const { id } = await bed.createNote.execute({ actorId: lyra, campaignId, content: content() });
  const read = async (actorId: typeof lyra) => bed.listNotes.execute({ actorId, campaignId });
  return { bed, mira, lyra, morn, campaignId, id, read };
}

describe('Notizen', () => {
  it('zeigen Verfasser und was der Betrachter damit tun darf', async () => {
    const { lyra, morn, read } = await aTable();

    const [ownNote] = await read(lyra);
    const [foreignNote] = await read(morn);

    expect(ownNote).toMatchObject({ authorName: 'Lyra', own: true, canDelete: true, pinned: false });
    expect(foreignNote).toMatchObject({ authorName: 'Lyra', own: false, canDelete: false });
  });

  it('erscheinen nur bei denen, die sie sehen dürfen', async () => {
    const { bed, mira, lyra, morn, campaignId, read } = await aTable();
    await bed.createNote.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Geheim', audience: PRIVATE }),
    });
    await bed.createNote.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'An Mira', audience: { visibility: 'selected_users', sharedWith: [mira] } }),
    });

    const titlesOf = async (user: typeof lyra) => (await read(user)).map((note) => note.title).sort();

    expect(await titlesOf(lyra)).toEqual(['An Mira', 'Einkauf', 'Geheim']);
    expect(await titlesOf(mira)).toEqual(['An Mira', 'Einkauf']);
    expect(await titlesOf(morn)).toEqual(['Einkauf']);
  });

  it('verbergen Geheimblöcke vor Mitspielern, auch nach ihrem Häkchen bleiben sie erhalten', async () => {
    const { bed, mira, lyra, campaignId, read } = await aTable();
    const { id } = await bed.createNote.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'SL', body: '- [ ] Seil\n\n> [!sl]\n> Das Seil ist morsch' }),
    });
    await bed.setNoteTask.execute({
      actorId: lyra,
      campaignId,
      id,
      task: { line: 1, text: '- [ ] Seil', checked: true },
    });

    const seenByLyra = (await read(lyra)).find((note) => note.id === id);
    const seenByMira = (await read(mira)).find((note) => note.id === id);

    expect(seenByLyra?.body).toBe('- [x] Seil');
    expect(seenByMira?.body).toContain('Das Seil ist morsch');
    expect(seenByMira?.body).toContain('- [x] Seil');
  });

  it('ändert nur der Verfasser', async () => {
    const { bed, mira, campaignId, id } = await aTable();

    await expect(
      bed.updateNote.execute({ actorId: mira, campaignId, id, content: content(), version: 1 }),
    ).rejects.toThrow(NotePermissionError);
  });

  it('melden gleichzeitige Änderungen, und der Verfasser kann seine Fassung trotzdem speichern', async () => {
    const { bed, lyra, morn, campaignId, id, read } = await aTable();
    await bed.setNoteTask.execute({
      actorId: morn,
      campaignId,
      id,
      task: { line: 1, text: '- [ ] Seil', checked: true },
    });
    const mine = content({ body: 'Meine Fassung' });

    await expect(bed.updateNote.execute({ actorId: lyra, campaignId, id, content: mine, version: 1 })).rejects.toThrow(
      ConcurrentModificationError,
    );
    await bed.overwriteNote.execute({ actorId: lyra, campaignId, id, content: mine });

    expect((await read(lyra))[0]?.body).toBe('Meine Fassung');
  });

  it('pinnt nur der Verfasser', async () => {
    const { bed, lyra, morn, campaignId, id, read } = await aTable();

    await bed.setNotePinned.execute({ actorId: lyra, campaignId, id, pinned: true });

    expect((await read(morn))[0]?.pinned).toBe(true);
    await expect(bed.setNotePinned.execute({ actorId: morn, campaignId, id, pinned: false })).rejects.toThrow(
      NotePermissionError,
    );
  });

  it('lassen schnelle Häkchen nacheinander zu, auch wenn der Client noch den alten Text kennt', async () => {
    const { bed, morn, campaignId, id, read } = await aTable();
    const tick = (line: number, text: string) =>
      bed.setNoteTask.execute({ actorId: morn, campaignId, id, task: { line, text, checked: true } });

    await tick(1, '- [ ] Seil');
    await tick(2, '- [ ] Öl');

    expect((await read(morn))[0]?.body).toBe('- [x] Seil\n- [x] Öl');
  });

  it('melden ein Häkchen auf eine Aufgabe, die nicht mehr dort steht', async () => {
    const { bed, lyra, morn, campaignId, id } = await aTable();
    await bed.updateNote.execute({
      actorId: lyra,
      campaignId,
      id,
      content: content({ body: '- [ ] Öl' }),
      version: 1,
    });

    await expect(
      bed.setNoteTask.execute({ actorId: morn, campaignId, id, task: { line: 1, text: '- [ ] Seil', checked: true } }),
    ).rejects.toThrow(NoteTaskChangedError);
  });

  it('verraten verborgene Notizen nicht: Fremde bekommen dieselbe Antwort wie für fehlende', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const { id } = await bed.createNote.execute({ actorId: lyra, campaignId, content: content({ audience: PRIVATE }) });

    await expect(
      bed.setNoteTask.execute({ actorId: morn, campaignId, id, task: { line: 1, text: '- [ ] Seil', checked: true } }),
    ).rejects.toThrow(NoteNotFoundError);
    await expect(bed.deleteNote.execute({ actorId: morn, campaignId, id })).rejects.toThrow(NoteNotFoundError);
  });

  it('löscht die SL nur, wenn die Notiz der Gruppe gehört', async () => {
    const { bed, mira, lyra, campaignId, id, read } = await aTable();
    const shared = await bed.createNote.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'An Mira', audience: { visibility: 'selected_users', sharedWith: [mira] } }),
    });

    await expect(bed.deleteNote.execute({ actorId: mira, campaignId, id: shared.id })).rejects.toThrow(
      NotePermissionError,
    );
    await bed.deleteNote.execute({ actorId: mira, campaignId, id });

    expect((await read(mira)).map((note) => note.title)).toEqual(['An Mira']);
  });

  it('folgen einer umbenannten Wiki-Seite, auch in Notizen, die der Umbenennende nicht sieht', async () => {
    const { bed, mira, lyra, campaignId, read } = await aTable();
    await bed.createNote.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Frage', body: 'Wer ist [[Odalric]]?', audience: PRIVATE }),
    });
    const pageContent = { title: 'Odalric', type: '', parentId: null, templateId: null, properties: [], body: '' };
    const page = await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: pageContent,
      audience: PARTY,
    });
    await bed.updateWikiPage.execute({
      actorId: mira,
      campaignId,
      id: page.id,
      content: { ...pageContent, title: 'Odalric Fahl' },
      version: 1,
    });

    const note = (await read(lyra)).find((candidate) => candidate.title === 'Frage');

    expect(note?.body).toBe('Wer ist [[Odalric Fahl]]?');
  });
});
