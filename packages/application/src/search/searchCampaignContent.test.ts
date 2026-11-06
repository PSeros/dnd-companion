import type { AudienceChoice, NoteContent } from '@dnd/domain';
import { SearchTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';

const PARTY: AudienceChoice = { visibility: 'party', sharedWith: [] };
const PRIVATE: AudienceChoice = { visibility: 'private', sharedWith: [] };

const note = (overrides: Partial<NoteContent>): NoteContent => ({
  title: 'Notiz',
  body: '',
  audience: PARTY,
  ...overrides,
});

const pageContent = (title: string, body = '') => ({
  title,
  type: '',
  parentId: null,
  templateId: null,
  properties: [],
  body,
});

/** Mira leitet, Lyra und Morn spielen mit. */
async function aTable() {
  const bed = new SearchTestbed();
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  const search = (actorId: typeof mira, query: string) =>
    bed.searchCampaignContent.execute({ actorId, query, campaignId });
  const titles = async (actorId: typeof mira, query: string) => (await search(actorId, query)).map((hit) => hit.title);
  return { bed, mira, lyra, morn, campaignId, search, titles };
}

describe('Suche in Wiki, Sessions und Notizen', () => {
  it('findet alle drei Arten über Titel und Text', async () => {
    const { bed, mira, lyra, campaignId, search } = await aTable();
    await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: pageContent('Sturmwacht'),
      audience: PARTY,
    });
    await bed.createNote.execute({
      actorId: lyra,
      campaignId,
      content: note({ title: 'Einkauf', body: 'Seil in Sturmwacht kaufen' }),
    });
    const session = await bed.createPlaySession.execute({ actorId: mira, campaignId });
    await bed.addContribution.execute({
      actorId: lyra,
      campaignId,
      sessionId: session.id,
      body: 'Wir erreichten Sturmwacht bei Nacht.',
      audience: PARTY,
    });

    const hits = await search(mira, 'sturmwacht');

    expect(hits.map((hit) => [hit.kind, hit.title]).sort()).toEqual([
      ['note', 'Einkauf'],
      ['session', ''],
      ['wikiPage', 'Sturmwacht'],
    ]);
    expect(hits.find((hit) => hit.kind === 'session')?.number).toBe(1);
    expect(hits.find((hit) => hit.kind === 'note')?.excerpt).toBe('Seil in Sturmwacht kaufen');
  });

  it('findet Felder aus dem Steckbrief', async () => {
    const { bed, mira, campaignId, titles } = await aTable();
    await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: { ...pageContent('Odalric'), properties: [{ key: 'Gilde', value: 'Aschehand' }] },
      audience: PARTY,
    });

    expect(await titles(mira, 'aschehand')).toEqual(['Odalric']);
  });

  it('verrät keine Geheimblöcke an Mitspieler, weder als Treffer noch im Ausschnitt', async () => {
    const { bed, mira, lyra, campaignId, search, titles } = await aTable();
    await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: pageContent('Maren', 'Eine Händlerin.\n\n> [!sl]\n> Sie ist die Verräterin'),
      audience: PARTY,
    });
    await bed.createNote.execute({
      actorId: mira,
      campaignId,
      content: note({ title: 'Zettel', body: 'Offen\n\n> [!sl]\n> Die Verräterin notiert' }),
    });
    const session = await bed.createPlaySession.execute({ actorId: mira, campaignId });
    await bed.updatePlaySession.execute({
      actorId: mira,
      campaignId,
      id: session.id,
      version: 1,
      content: {
        title: 'Hafen',
        playedOn: '2026-11-06',
        inGameDay: '',
        heroIds: [],
        recap: '',
        report: '> [!sl]\n> Die Verräterin war dabei',
      },
    });

    expect(await titles(mira, 'verräterin')).toHaveLength(3);
    expect(await search(lyra, 'verräterin')).toEqual([]);
    const maren = await search(lyra, 'maren');
    expect(JSON.stringify(maren)).not.toContain('Verräterin');
  });

  it('verrät keine fremden privaten Inhalte, auch nicht an die SL', async () => {
    const { bed, mira, lyra, morn, campaignId, titles } = await aTable();
    await bed.createNote.execute({
      actorId: lyra,
      campaignId,
      content: note({ title: 'Tagebuch', body: 'Schatz', audience: PRIVATE }),
    });
    await bed.createWikiPage.execute({
      actorId: lyra,
      campaignId,
      content: pageContent('Schatzkarte'),
      audience: PRIVATE,
    });
    const session = await bed.createPlaySession.execute({ actorId: mira, campaignId });
    await bed.addContribution.execute({
      actorId: lyra,
      campaignId,
      sessionId: session.id,
      body: 'Mein Schatz',
      audience: { visibility: 'selected_users', sharedWith: [mira] },
    });

    expect((await titles(lyra, 'schatz')).sort()).toEqual(['', 'Schatzkarte', 'Tagebuch']);
    expect(await titles(mira, 'schatz')).toEqual(['']);
    expect(await titles(morn, 'schatz')).toEqual([]);
  });

  it('sieht ausgeblendete Steckbrief-Werte nicht als Treffer', async () => {
    const { bed, mira, campaignId, titles } = await aTable();
    const template = await bed.createWikiTemplate.execute({
      actorId: mira,
      campaignId,
      content: { name: 'NPC', pageType: 'NPC', properties: [{ key: 'Gilde', value: '' }], body: '' },
    });
    await bed.createWikiPage.execute({
      actorId: mira,
      campaignId,
      content: {
        ...pageContent('Odalric'),
        templateId: template.id,
        properties: [{ key: 'Gilde', value: 'Aschehand' }],
      },
      audience: PARTY,
    });
    await bed.updateWikiTemplate.execute({
      actorId: mira,
      campaignId,
      id: template.id,
      content: { name: 'NPC', pageType: 'NPC', properties: [], body: '' },
      renames: [],
      version: 1,
    });

    expect(await titles(mira, 'aschehand')).toEqual([]);
  });

  it('nennt Treffer im Titel zuerst und je Art höchstens fünf', async () => {
    const { bed, mira, campaignId, search } = await aTable();
    for (const title of ['A', 'B', 'C', 'D', 'E', 'F']) {
      await bed.createNote.execute({ actorId: mira, campaignId, content: note({ title, body: 'brosche' }) });
    }
    await bed.createNote.execute({ actorId: mira, campaignId, content: note({ title: 'Zur Brosche' }) });

    const hits = await search(mira, 'brosche');

    expect(hits).toHaveLength(5);
    expect(hits[0]?.title).toBe('Zur Brosche');
  });

  it('sucht ohne Abenteuer in allen eigenen, aber nie in fremden', async () => {
    const { bed, mira, lyra, campaignId } = await aTable();
    const other = await bed.campaignLedBy(mira);
    const foreign = await bed.campaignLedBy(lyra);
    await bed.createNote.execute({ actorId: mira, campaignId, content: note({ title: 'Karte eins' }) });
    await bed.createNote.execute({ actorId: mira, campaignId: other, content: note({ title: 'Karte zwei' }) });
    await bed.createNote.execute({ actorId: lyra, campaignId: foreign, content: note({ title: 'Karte drei' }) });

    const everywhere = await bed.searchCampaignContent.execute({ actorId: mira, query: 'karte' });
    const elsewhere = await bed.searchCampaignContent.execute({ actorId: mira, query: 'karte', campaignId: foreign });

    expect(everywhere.map((hit) => hit.title)).toEqual(['Karte eins', 'Karte zwei']);
    expect(elsewhere).toEqual([]);
  });

  it('gibt ohne Suchwort nichts zurück', async () => {
    const { bed, mira, campaignId, search } = await aTable();
    await bed.createNote.execute({ actorId: mira, campaignId, content: note({ title: 'Karte' }) });

    expect(await search(mira, '   ')).toEqual([]);
  });
});
