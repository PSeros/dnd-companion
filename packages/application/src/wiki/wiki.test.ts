import {
  asWikiPageId,
  InvalidPortraitError,
  InvalidWikiContentError,
  SecretBlockNotAllowedError,
  type WikiPageContent,
} from '@dnd/domain';
import { aSpell, WikiTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { ConcurrentModificationError, WikiPageNotFoundError, WikiTemplateNotFoundError } from '../errors';

const content = (overrides: Partial<WikiPageContent> = {}): WikiPageContent => ({
  title: 'Odalric',
  type: 'NPC',
  parentId: null,
  templateId: null,
  properties: [],
  body: 'Schmuggler',
  ...overrides,
});
const PARTY = { visibility: 'party', sharedWith: [] } as const;
const PRIVATE = { visibility: 'private', sharedWith: [] } as const;

/** Mira leitet, Lyra und Morn spielen mit, Vex gehört nicht dazu. */
async function aTable() {
  const bed = new WikiTestbed();
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const vex = bed.user('Vex');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  return { bed, mira, lyra, morn, vex, campaignId };
}

describe('Wiki-Seiten', () => {
  it('zeigen allen Mitgliedern, was für die Gruppe geschrieben ist', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });

    const pages = await bed.listWikiPages.execute({ actorId: morn, campaignId });

    expect(pages.map((page) => page.title)).toEqual(['Odalric']);
  });

  it('verbergen Private auch vor der Spielleitung', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PRIVATE });

    const pages = await bed.listWikiPages.execute({ actorId: mira, campaignId });

    expect(pages).toEqual([]);
  });

  it('melden verborgene Seiten als nicht vorhanden', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content(),
      audience: PRIVATE,
    });

    const read = bed.getWikiPage.execute({ actorId: morn, campaignId, id });

    await expect(read).rejects.toThrow(WikiPageNotFoundError);
  });

  it('zeigen ausgewählten Personen den Eintrag', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content(),
      audience: { visibility: 'selected_users', sharedWith: [morn] },
    });

    const page = await bed.getWikiPage.execute({ actorId: morn, campaignId, id });

    expect(page.title).toBe('Odalric');
  });

  it('filtern Geheimblöcke für Mitspieler schon auf dem Server', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ body: 'Offen\n\n> [!sl]\n> Geheim' }),
      audience: PARTY,
    });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.body).toBe('Offen');
  });

  it('behalten Geheimblöcke, wenn ein Mitspieler die Seite bearbeitet', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ body: 'Offen\n\n> [!sl]\n> Geheim' }),
      audience: PARTY,
    });
    await bed.updateWikiPage.execute({
      actorId: lyra,
      campaignId,
      id,
      version: 1,
      content: content({ body: 'Offen\n\nNeu von Lyra' }),
    });

    const page = await bed.getWikiPage.execute({ actorId: mira, campaignId, id });

    expect(page.body).toBe('Offen\n\n> [!sl]\n> Geheim\n\nNeu von Lyra');
  });

  it('verbieten Mitspielern eigene Geheimblöcke', async () => {
    const { bed, lyra, campaignId } = await aTable();

    const create = bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ body: '> [!sl]\n> Geheim' }),
      audience: PARTY,
    });

    await expect(create).rejects.toThrow(SecretBlockNotAllowedError);
  });

  it('lassen jedes Mitglied Seiten der Gruppe bearbeiten', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });
    await bed.updateWikiPage.execute({ actorId: morn, campaignId, id, version: 1, content: content({ title: 'Neu' }) });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.title).toBe('Neu');
  });

  it('lehnen veraltete Stände ab', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });
    await bed.updateWikiPage.execute({ actorId: morn, campaignId, id, version: 1, content: content() });

    const update = bed.updateWikiPage.execute({ actorId: lyra, campaignId, id, version: 1, content: content() });

    await expect(update).rejects.toThrow(ConcurrentModificationError);
  });

  it('melden nach dem Speichern den neuen Stand', async () => {
    const { bed, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });

    const saved = await bed.updateWikiPage.execute({ actorId: lyra, campaignId, id, version: 1, content: content() });

    expect(saved.version).toBe(2);
  });

  it('dürfen nicht unter einer verborgenen Seite angelegt werden', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const hidden = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content(),
      audience: PRIVATE,
    });

    const create = bed.createWikiPage.execute({
      actorId: morn,
      campaignId,
      content: content({ parentId: hidden.id }),
      audience: PARTY,
    });

    await expect(create).rejects.toThrow(WikiPageNotFoundError);
  });

  it('zeigen eine verborgene Elternseite nicht und lösen sich beim Speichern nicht von ihr', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const parent = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content(),
      audience: PRIVATE,
    });
    const child = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Kind', parentId: parent.id }),
      audience: PARTY,
    });
    await bed.updateWikiPage.execute({
      actorId: morn,
      campaignId,
      id: child.id,
      version: 1,
      content: content({ title: 'Kind', parentId: null }),
    });

    const seenByAuthor = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id: child.id });

    expect(seenByAuthor.parentId).toBe(parent.id);
  });

  it('dürfen keine Schleife bilden', async () => {
    const { bed, lyra, campaignId } = await aTable();
    const parent = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });
    const child = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Kind', parentId: parent.id }),
      audience: PARTY,
    });

    const update = bed.updateWikiPage.execute({
      actorId: lyra,
      campaignId,
      id: parent.id,
      version: 1,
      content: content({ parentId: child.id }),
    });

    await expect(update).rejects.toThrow(InvalidWikiContentError);
  });

  it('lassen Unterseiten beim Löschen nachrücken', async () => {
    const { bed, lyra, campaignId } = await aTable();
    const parent = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });
    const child = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Kind', parentId: parent.id }),
      audience: PARTY,
    });
    await bed.deleteWikiPage.execute({ actorId: lyra, campaignId, id: parent.id });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id: child.id });

    expect(page.parentId).toBeNull();
  });

  it('gehören zu ihrem Abenteuer', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    const other = await bed.campaignLedBy(mira, 'Anderes');
    const { id } = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });

    const read = bed.getWikiPage.execute({ actorId: mira, campaignId: other, id });

    await expect(read).rejects.toThrow(WikiPageNotFoundError);
  });

  it('melden eine unbekannte Seite als nicht vorhanden', async () => {
    const { bed, lyra, campaignId } = await aTable();

    const read = bed.getWikiPage.execute({ actorId: lyra, campaignId, id: asWikiPageId('fehlt') });

    await expect(read).rejects.toThrow(WikiPageNotFoundError);
  });
});

describe('Links zwischen Seiten', () => {
  it('zeigen, wer auf eine Seite verweist, auch aus dem Steckbrief', async () => {
    const { bed, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Sturmwacht' }),
      audience: PARTY,
    });
    await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Text', body: 'In [[sturmwacht#Hafen]] gesehen' }),
      audience: PARTY,
    });
    await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Steckbrief', properties: [{ key: 'Ort', value: '[[Sturmwacht]]' }] }),
      audience: PARTY,
    });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.backlinks.map((link) => link.title).sort()).toEqual(['Steckbrief', 'Text']);
  });

  it('zählen auch, wenn der Link nur in einem Feld der Vorlage steht', async () => {
    const { bed, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Sturmwacht' }),
      audience: PARTY,
    });
    const template = await bed.createWikiTemplate.execute({
      actorId: lyra,
      campaignId,
      content: { name: 'Bürger', pageType: 'NPC', properties: [], body: '' },
    });
    await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Alma', templateId: template.id }),
      audience: PARTY,
    });
    await bed.updateWikiTemplate.execute({
      actorId: lyra,
      campaignId,
      id: template.id,
      version: 1,
      content: { name: 'Bürger', pageType: 'NPC', properties: [{ key: 'Ort', value: '[[Sturmwacht]]' }], body: '' },
    });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.backlinks.map((link) => link.title)).toEqual(['Alma']);
  });

  it('zeigen am Verweis keine verborgene Elternseite', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'Sturmwacht' }),
      audience: PARTY,
    });
    const hidden = await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'Verschwörung' }),
      audience: PRIVATE,
    });
    await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'Hexe', parentId: hidden.id, body: '[[Sturmwacht]]' }),
      audience: PARTY,
    });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.backlinks.map((link) => link.parentId)).toEqual([null]);
  });

  it('verraten Mitspielern keine Links aus Geheimblöcken', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'Sturmwacht' }),
      audience: PARTY,
    });
    await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'Hexe', body: '> [!sl]\n> Lebt in [[Sturmwacht]]' }),
      audience: PARTY,
    });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.backlinks).toEqual([]);
  });

  it('zeigen der Spielleitung Links aus Geheimblöcken', async () => {
    const { bed, mira, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'Sturmwacht' }),
      audience: PARTY,
    });
    await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'Hexe', body: '> [!sl]\n> Lebt in [[Sturmwacht]]' }),
      audience: PARTY,
    });

    const page = await bed.getWikiPage.execute({ actorId: mira, campaignId, id });

    expect(page.backlinks.map((link) => link.title)).toEqual(['Hexe']);
  });

  it('verraten keine Links aus verborgenen Seiten', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Sturmwacht' }),
      audience: PARTY,
    });
    await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Geheimplan', body: '[[Sturmwacht]]' }),
      audience: PRIVATE,
    });

    const page = await bed.getWikiPage.execute({ actorId: morn, campaignId, id });

    expect(page.backlinks).toEqual([]);
  });

  it('folgen einer umbenannten Seite', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const target = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Odalric' }),
      audience: PARTY,
    });
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Text', body: '[[Odalric|Er]] und [[odalric]]' }),
      audience: PARTY,
    });
    await bed.updateWikiPage.execute({
      actorId: morn,
      campaignId,
      id: target.id,
      version: 1,
      content: content({ title: 'Odalric Fahl' }),
    });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.body).toBe('[[Odalric Fahl|Er]] und [[Odalric Fahl]]');
  });

  it('bleiben stehen, wenn der neue Titel schon vergeben ist', async () => {
    const { bed, lyra, campaignId } = await aTable();
    const target = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Alt' }),
      audience: PARTY,
    });
    await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Neu' }),
      audience: PARTY,
    });
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content({ title: 'Text', body: '[[Alt]]' }),
      audience: PARTY,
    });
    await bed.updateWikiPage.execute({
      actorId: lyra,
      campaignId,
      id: target.id,
      version: 1,
      content: content({ title: 'Neu' }),
    });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.body).toBe('[[Alt]]');
  });

  it('finden Seiten vor Regeln und verraten Verborgenes nicht', async () => {
    const bed = new WikiTestbed({ spells: [aSpell({ name: 'Nebelschritt', slug: 'nebelschritt' })] });
    const mira = bed.user('Mira');
    const lyra = bed.user('Lyra');
    const campaignId = await bed.campaignLedBy(mira);
    await bed.join(campaignId, { invitedBy: mira, userId: lyra });
    const { id } = await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'Sturmwacht', type: 'Ort' }),
      audience: PARTY,
    });
    await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ title: 'Hexe' }),
      audience: PRIVATE,
    });

    const resolved = await bed.resolveWikiLinks.execute({
      actorId: lyra,
      campaignId,
      titles: ['sturmwacht', 'Nebelschritt', 'Hexe', 'Niemand'],
      pages: await bed.listWikiPages.execute({ actorId: lyra, campaignId }),
    });

    expect(resolved).toEqual([
      { title: 'sturmwacht', target: { kind: 'page', id, title: 'Sturmwacht', type: 'Ort' } },
      {
        title: 'Nebelschritt',
        target: { kind: 'rule', ruleKind: 'spell', slug: 'nebelschritt', name: 'Nebelschritt', edition: '2014' },
      },
    ]);
  });
});

describe('Vorschau einer Seite', () => {
  it('beginnt mit dem Text ohne Überschrift und ohne Geheimblöcke', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: content({ body: '# Stadt\n\nGroß.\n\n> [!sl]\n> Geheim' }),
      audience: PARTY,
    });

    const excerpt = await bed.getWikiPageExcerpt.execute({ actorId: lyra, campaignId, id });

    expect(excerpt).toBe('Groß.');
  });

  it('gibt es für verborgene Seiten nicht', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content(),
      audience: PRIVATE,
    });

    const preview = bed.getWikiPageExcerpt.execute({ actorId: mira, campaignId, id });

    await expect(preview).rejects.toThrow(WikiPageNotFoundError);
  });
});

describe('Bilder von Wiki-Seiten', () => {
  const IMAGE = { bytes: new Uint8Array([1, 2, 3]), contentType: 'image/png' };

  it('zeigt die Seite mit einem Stand fürs Zwischenspeichern', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });
    await bed.setWikiPageImage.execute({ actorId: morn, campaignId, id, image: IMAGE });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.imageVersion).toBe(new Date('2026-10-27T18:00:00Z').getTime());
  });

  it('ändert die Version der Seite nicht, damit niemand beim Schreiben in einen Konflikt läuft', async () => {
    const { bed, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });
    await bed.setWikiPageImage.execute({ actorId: lyra, campaignId, id, image: IMAGE });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.version).toBe(1);
  });

  it('gibt es für alle, die die Seite nicht sehen dürfen, nicht', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content(),
      audience: PRIVATE,
    });
    await bed.setWikiPageImage.execute({ actorId: lyra, campaignId, id, image: IMAGE });

    const read = bed.getWikiPageImage.execute({ actorId: morn, campaignId, id });

    await expect(read).rejects.toThrow(WikiPageNotFoundError);
  });

  it('lässt sich nicht von außen auf verborgene Seiten laden', async () => {
    const { bed, lyra, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: content(),
      audience: PRIVATE,
    });

    const upload = bed.setWikiPageImage.execute({ actorId: morn, campaignId, id, image: IMAGE });

    await expect(upload).rejects.toThrow(WikiPageNotFoundError);
  });

  it('lehnt falsche Dateitypen ab', async () => {
    const { bed, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });

    const upload = bed.setWikiPageImage.execute({
      actorId: lyra,
      campaignId,
      id,
      image: { ...IMAGE, contentType: 'text/plain' },
    });

    await expect(upload).rejects.toThrow(InvalidPortraitError);
  });

  it('verschwindet beim Entfernen', async () => {
    const { bed, lyra, campaignId } = await aTable();
    const { id } = await bed.createWikiPage.execute({ actorId: lyra, campaignId, content: content(), audience: PARTY });
    await bed.setWikiPageImage.execute({ actorId: lyra, campaignId, id, image: IMAGE });
    await bed.removeWikiPageImage.execute({ actorId: lyra, campaignId, id });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page.imageVersion).toBeNull();
  });
});

describe('Steckbrief aus der Vorlage', () => {
  const FIELDS = [
    { key: 'Rasse', value: '' },
    { key: 'Beruf', value: '' },
  ];

  /** Lyra legt die Vorlage „Schiffer“ an und schreibt eine Seite daraus. */
  async function aPageFromTemplate() {
    const table = await aTable();
    const { bed, lyra, campaignId } = table;
    const template = await bed.createWikiTemplate.execute({
      actorId: lyra,
      campaignId,
      content: { name: 'Schiffer', pageType: 'NPC', properties: FIELDS, body: '' },
    });
    const { id } = await bed.createWikiPageFromTemplate.execute({
      actorId: lyra,
      campaignId,
      title: 'Odalric',
      templateId: template.id,
      audience: PARTY,
    });
    await bed.updateWikiPage.execute({
      actorId: lyra,
      campaignId,
      id,
      version: 1,
      content: content({
        templateId: template.id,
        properties: [
          { key: 'Rasse', value: 'Halbelf' },
          { key: 'Beruf', value: 'Schmuggler' },
        ],
      }),
    });
    return { ...table, templateId: template.id, id };
  }

  const changeFields = (
    table: Awaited<ReturnType<typeof aPageFromTemplate>>,
    properties: readonly { readonly key: string; readonly value: string }[],
    renames: readonly { readonly from: string; readonly to: string }[] = [],
  ) =>
    table.bed.updateWikiTemplate.execute({
      actorId: table.morn,
      campaignId: table.campaignId,
      id: table.templateId,
      version: 1,
      content: { name: 'Schiffer', pageType: 'NPC', properties, body: '' },
      renames,
    });

  const fieldsOf = async (table: Awaited<ReturnType<typeof aPageFromTemplate>>) => {
    const { bed, lyra, campaignId, id } = table;
    return (await bed.getWikiPage.execute({ actorId: lyra, campaignId, id })).properties;
  };

  it('zeigt ein neues Feld auch auf bestehenden Seiten', async () => {
    const table = await aPageFromTemplate();
    await changeFields(table, [...FIELDS, { key: 'Heimathafen', value: '' }]);

    const fields = await fieldsOf(table);

    expect(fields).toEqual([
      { key: 'Rasse', value: 'Halbelf' },
      { key: 'Beruf', value: 'Schmuggler' },
      { key: 'Heimathafen', value: '' },
    ]);
  });

  it('nimmt beim Umbenennen die Werte mit', async () => {
    const table = await aPageFromTemplate();
    await changeFields(table, [{ key: 'Volk', value: '' }, FIELDS[1]!], [{ from: 'Rasse', to: 'Volk' }]);

    const fields = await fieldsOf(table);

    expect(fields).toEqual([
      { key: 'Volk', value: 'Halbelf' },
      { key: 'Beruf', value: 'Schmuggler' },
    ]);
  });

  it('blendet ein gelöschtes Feld aus', async () => {
    const table = await aPageFromTemplate();
    await changeFields(table, [FIELDS[1]!]);

    const fields = await fieldsOf(table);

    expect(fields).toEqual([{ key: 'Beruf', value: 'Schmuggler' }]);
  });

  it('holt den Wert zurück, wenn das Feld wiederkommt', async () => {
    const table = await aPageFromTemplate();
    await changeFields(table, [FIELDS[1]!]);
    await table.bed.updateWikiTemplate.execute({
      actorId: table.morn,
      campaignId: table.campaignId,
      id: table.templateId,
      version: 2,
      content: { name: 'Schiffer', pageType: 'NPC', properties: FIELDS, body: '' },
    });

    const fields = await fieldsOf(table);

    expect(fields).toEqual([
      { key: 'Rasse', value: 'Halbelf' },
      { key: 'Beruf', value: 'Schmuggler' },
    ]);
  });

  it('erhält ausgeblendete Werte, wenn jemand die Seite speichert', async () => {
    const table = await aPageFromTemplate();
    const { bed, lyra, campaignId, id, templateId } = table;
    await changeFields(table, [FIELDS[1]!]);
    await bed.updateWikiPage.execute({
      actorId: lyra,
      campaignId,
      id,
      version: 2,
      content: content({ templateId, properties: [{ key: 'Beruf', value: 'Wirt' }] }),
    });
    await bed.updateWikiTemplate.execute({
      actorId: lyra,
      campaignId,
      id: templateId,
      version: 2,
      content: { name: 'Schiffer', pageType: 'NPC', properties: FIELDS, body: '' },
    });

    const fields = await fieldsOf(table);

    expect(fields).toEqual([
      { key: 'Rasse', value: 'Halbelf' },
      { key: 'Beruf', value: 'Wirt' },
    ]);
  });

  it('nimmt auf der Seite keine neuen Felder an', async () => {
    const table = await aPageFromTemplate();
    const { bed, lyra, campaignId, id, templateId } = table;
    await bed.updateWikiPage.execute({
      actorId: lyra,
      campaignId,
      id,
      version: 2,
      content: content({ templateId, properties: [{ key: 'Erfunden', value: 'nein' }] }),
    });

    const fields = await fieldsOf(table);

    expect(fields.map((field) => field.key)).toEqual(['Rasse', 'Beruf']);
  });

  it('lässt der Seite ihre Felder, wenn die Vorlage gelöscht wird', async () => {
    const table = await aPageFromTemplate();
    const { bed, lyra, campaignId, id, templateId } = table;
    await changeFields(table, [FIELDS[1]!]);
    await bed.deleteWikiTemplate.execute({ actorId: lyra, campaignId, id: templateId });

    const page = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id });

    expect(page).toMatchObject({ templateId: null, properties: [{ key: 'Beruf', value: 'Schmuggler' }] });
  });

  it('lehnt doppelte Feldnamen in der Vorlage ab', async () => {
    const table = await aPageFromTemplate();

    const change = changeFields(table, [FIELDS[0]!, FIELDS[0]!]);

    await expect(change).rejects.toThrow(InvalidWikiContentError);
  });

  it('lehnt eine fremde Vorlage ab', async () => {
    const table = await aPageFromTemplate();
    const { bed, mira, lyra, campaignId, id } = table;
    const other = await bed.campaignLedBy(mira, 'Anderes');
    const [foreign] = await bed.listWikiTemplates.execute({ actorId: mira, campaignId: other });

    const update = bed.updateWikiPage.execute({
      actorId: lyra,
      campaignId,
      id,
      version: 2,
      content: content({ templateId: foreign!.id }),
    });

    await expect(update).rejects.toThrow(WikiTemplateNotFoundError);
  });
});

describe('Wiki-Vorlagen', () => {
  it('bringt jedes neue Abenteuer mit', async () => {
    const { bed, lyra, campaignId } = await aTable();

    const templates = await bed.listWikiTemplates.execute({ actorId: lyra, campaignId });

    expect(templates.map((template) => template.name)).toEqual([
      'Fraktion',
      'Gegenstand',
      'Gottheit',
      'Legende',
      'NPC',
      'Ort',
      'Sonstiges',
    ]);
  });

  it('kann jedes Mitglied neu anlegen', async () => {
    const { bed, morn, campaignId } = await aTable();
    await bed.createWikiTemplate.execute({
      actorId: morn,
      campaignId,
      content: { name: 'Schiff', pageType: 'Schiff', properties: [{ key: 'Heimathafen', value: '' }], body: '# Crew' },
    });

    const templates = await bed.listWikiTemplates.execute({ actorId: morn, campaignId });

    expect(templates.map((template) => template.name)).toContain('Schiff');
  });

  it('kann jedes Mitglied ändern', async () => {
    const { bed, morn, campaignId } = await aTable();
    const [first] = await bed.listWikiTemplates.execute({ actorId: morn, campaignId });
    await bed.updateWikiTemplate.execute({
      actorId: morn,
      campaignId,
      id: first!.id,
      version: first!.version,
      content: { ...first!, name: 'Gilde' },
    });

    const templates = await bed.listWikiTemplates.execute({ actorId: morn, campaignId });

    expect(templates.map((template) => template.name)).toContain('Gilde');
  });

  it('verstecken Geheimblöcke vor Mitspielern und erhalten sie beim Bearbeiten', async () => {
    const { bed, mira, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiTemplate.execute({
      actorId: mira,
      campaignId,
      content: { name: 'Geheim', pageType: 'NPC', properties: [], body: 'Offen\n\n> [!sl]\n> Plan' },
    });
    await bed.updateWikiTemplate.execute({
      actorId: morn,
      campaignId,
      id,
      version: 1,
      content: { name: 'Geheim', pageType: 'NPC', properties: [], body: 'Offen ergänzt' },
    });

    const templates = await bed.listWikiTemplates.execute({ actorId: mira, campaignId });

    expect(templates.find((template) => template.id === id)?.body).toBe('Offen ergänzt\n\n> [!sl]\n> Plan');
  });

  it('kopiert der Mitspieler ohne Geheimblöcke in seine Seite', async () => {
    const { bed, mira, morn, campaignId } = await aTable();
    const template = await bed.createWikiTemplate.execute({
      actorId: mira,
      campaignId,
      content: {
        name: 'Schiff',
        pageType: 'Schiff',
        properties: [{ key: 'Heimathafen', value: '' }],
        body: 'Crew\n\n> [!sl]\n> Plan',
      },
    });
    const { id } = await bed.createWikiPageFromTemplate.execute({
      actorId: morn,
      campaignId,
      title: 'Manticore',
      templateId: template.id,
      audience: PARTY,
    });

    const page = await bed.getWikiPage.execute({ actorId: mira, campaignId, id });

    expect(page).toMatchObject({
      title: 'Manticore',
      type: 'Schiff',
      properties: [{ key: 'Heimathafen', value: '' }],
      body: 'Crew',
    });
  });

  it('lässt sich auch ganz weglassen', async () => {
    const { bed, morn, campaignId } = await aTable();
    const { id } = await bed.createWikiPageFromTemplate.execute({
      actorId: morn,
      campaignId,
      title: 'Leer',
      templateId: null,
      audience: PARTY,
    });

    const page = await bed.getWikiPage.execute({ actorId: morn, campaignId, id });

    expect(page).toMatchObject({ type: 'Sonstiges', properties: [], body: '' });
  });

  it('lassen beim Löschen keine Reste zurück', async () => {
    const { bed, morn, campaignId } = await aTable();
    const [first] = await bed.listWikiTemplates.execute({ actorId: morn, campaignId });
    await bed.deleteWikiTemplate.execute({ actorId: morn, campaignId, id: first!.id });

    const remove = bed.deleteWikiTemplate.execute({ actorId: morn, campaignId, id: first!.id });

    await expect(remove).rejects.toThrow(WikiTemplateNotFoundError);
  });
});
