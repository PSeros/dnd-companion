import {
  type AudienceChoice,
  CampaignPermissionError,
  type PlaySessionContent,
  SessionContributionPermissionError,
} from '@dnd/domain';
import { SessionsTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { ConcurrentModificationError, PlaySessionNotFoundError, SessionContributionNotFoundError } from '../errors';

const PARTY: AudienceChoice = { visibility: 'party', sharedWith: [] };
const PRIVATE: AudienceChoice = { visibility: 'private', sharedWith: [] };

const content = (overrides: Partial<PlaySessionContent> = {}): PlaySessionContent => ({
  title: 'Die Brosche',
  playedOn: '2026-10-12',
  inGameDay: '9',
  heroIds: [],
  recap: '',
  report: '',
  ...overrides,
});

/** Mira leitet, Lyra und Morn spielen mit; es gibt schon eine Session. */
async function aTable() {
  const bed = new SessionsTestbed();
  const mira = bed.user('Mira');
  const lyra = bed.user('Lyra');
  const morn = bed.user('Morn');
  const campaignId = await bed.campaignLedBy(mira);
  await bed.join(campaignId, { invitedBy: mira, userId: lyra });
  await bed.join(campaignId, { invitedBy: mira, userId: morn });
  const { id } = await bed.createPlaySession.execute({ actorId: lyra, campaignId });
  return { bed, mira, lyra, morn, campaignId, id };
}

describe('Sessions', () => {
  it('bekommen fortlaufende Nummern und das heutige Datum', async () => {
    const { bed, morn, campaignId } = await aTable();
    await bed.createPlaySession.execute({ actorId: morn, campaignId });

    const sessions = await bed.listPlaySessions.execute({ actorId: morn, campaignId });

    expect(sessions.map((session) => [session.number, session.playedOn])).toEqual([
      [2, '2026-10-27'],
      [1, '2026-10-27'],
    ]);
  });

  it('zählen nach dem Löschen weiter, ohne eine Nummer doppelt zu vergeben', async () => {
    const { bed, mira, campaignId } = await aTable();
    const second = await bed.createPlaySession.execute({ actorId: mira, campaignId });
    await bed.deletePlaySession.execute({ actorId: mira, campaignId, id: second.id });
    await bed.createPlaySession.execute({ actorId: mira, campaignId });

    const sessions = await bed.listPlaySessions.execute({ actorId: mira, campaignId });

    expect(sessions.map((session) => session.number)).toEqual([2, 1]);
  });

  it('filtern Geheimblöcke für Mitspieler schon auf dem Server', async () => {
    const { bed, mira, lyra, campaignId, id } = await aTable();
    await bed.updatePlaySession.execute({
      actorId: mira,
      campaignId,
      id,
      version: 1,
      content: content({ recap: 'R\n\n> [!sl]\n> Geheim', report: 'B\n\n> [!sl]\n> Geheim' }),
    });

    const session = await bed.getPlaySession.execute({ actorId: lyra, campaignId, id });

    expect([session.recap, session.report]).toEqual(['R', 'B']);
  });

  it('lehnen veraltete Stände ab', async () => {
    const { bed, lyra, morn, campaignId, id } = await aTable();
    await bed.updatePlaySession.execute({ actorId: lyra, campaignId, id, version: 1, content: content() });

    const update = bed.updatePlaySession.execute({ actorId: morn, campaignId, id, version: 1, content: content() });

    await expect(update).rejects.toThrow(ConcurrentModificationError);
  });

  it('löscht nur die Spielleitung', async () => {
    const { bed, lyra, campaignId, id } = await aTable();

    const remove = bed.deletePlaySession.execute({ actorId: lyra, campaignId, id });

    await expect(remove).rejects.toThrow(CampaignPermissionError);
  });

  it('nehmen beim Löschen ihre Beiträge mit', async () => {
    const { bed, mira, lyra, campaignId, id } = await aTable();
    const { id: contribution } = await bed.addContribution.execute({
      actorId: lyra,
      campaignId,
      sessionId: id,
      body: 'Text',
      audience: PARTY,
    });
    await bed.deletePlaySession.execute({ actorId: mira, campaignId, id });

    const remove = bed.deleteContribution.execute({ actorId: lyra, campaignId, id: contribution });

    await expect(remove).rejects.toThrow(SessionContributionNotFoundError);
  });

  it('gehören zu ihrem Abenteuer', async () => {
    const { bed, mira, campaignId, id } = await aTable();
    const other = await bed.campaignLedBy(mira, 'Anderes');
    expect(other).not.toBe(campaignId);

    const read = bed.getPlaySession.execute({ actorId: mira, campaignId: other, id });

    await expect(read).rejects.toThrow(PlaySessionNotFoundError);
  });
});

describe('Beiträge', () => {
  it('zeigen ihren Verfasser', async () => {
    const { bed, lyra, morn, campaignId, id } = await aTable();
    await bed.addContribution.execute({ actorId: lyra, campaignId, sessionId: id, body: 'Text', audience: PARTY });

    const session = await bed.getPlaySession.execute({ actorId: morn, campaignId, id });

    expect(session.contributions[0]).toMatchObject({ authorName: 'Lyra', canEdit: false, canDelete: false });
  });

  it('verbergen Private auch vor der Spielleitung', async () => {
    const { bed, mira, lyra, campaignId, id } = await aTable();
    await bed.addContribution.execute({ actorId: lyra, campaignId, sessionId: id, body: 'Text', audience: PRIVATE });

    const session = await bed.getPlaySession.execute({ actorId: mira, campaignId, id });

    expect(session.contributions).toEqual([]);
  });

  it('zeigen ausgewählten Personen den Beitrag', async () => {
    const { bed, mira, lyra, morn, campaignId, id } = await aTable();
    await bed.addContribution.execute({
      actorId: lyra,
      campaignId,
      sessionId: id,
      body: 'Nur für die SL',
      audience: { visibility: 'selected_users', sharedWith: [mira] },
    });

    const [seenByGm, seenByMorn] = await Promise.all([
      bed.getPlaySession.execute({ actorId: mira, campaignId, id }),
      bed.getPlaySession.execute({ actorId: morn, campaignId, id }),
    ]);

    expect([seenByGm.contributions.length, seenByMorn.contributions.length]).toEqual([1, 0]);
  });

  it('melden fremde private Beiträge als nicht vorhanden', async () => {
    const { bed, lyra, morn, campaignId, id } = await aTable();
    const { id: contribution } = await bed.addContribution.execute({
      actorId: lyra,
      campaignId,
      sessionId: id,
      body: 'Text',
      audience: PRIVATE,
    });

    const update = bed.updateContribution.execute({
      actorId: morn,
      campaignId,
      id: contribution,
      body: 'Neu',
      audience: PARTY,
      version: 1,
    });

    await expect(update).rejects.toThrow(SessionContributionNotFoundError);
  });

  it('ändert nur der Verfasser', async () => {
    const { bed, lyra, morn, campaignId, id } = await aTable();
    const { id: contribution } = await bed.addContribution.execute({
      actorId: lyra,
      campaignId,
      sessionId: id,
      body: 'Text',
      audience: PARTY,
    });

    const update = bed.updateContribution.execute({
      actorId: morn,
      campaignId,
      id: contribution,
      body: 'Neu',
      audience: PARTY,
      version: 1,
    });

    await expect(update).rejects.toThrow(SessionContributionPermissionError);
  });
});

describe('Links aus Sessions ins Wiki', () => {
  async function aPageNamedOdalric(table: Awaited<ReturnType<typeof aTable>>) {
    return table.bed.createWikiPage.execute({
      actorId: table.mira,
      campaignId: table.campaignId,
      content: { title: 'Odalric', type: 'NPC', parentId: null, templateId: null, properties: [], body: '' },
      audience: PARTY,
    });
  }

  it('erscheinen auf der Seite unter „Erwähnt in“', async () => {
    const table = await aTable();
    const { bed, lyra, campaignId, id } = table;
    const page = await aPageNamedOdalric(table);
    await bed.updatePlaySession.execute({
      actorId: lyra,
      campaignId,
      id,
      version: 1,
      content: content({ report: 'Wir trafen [[Odalric]].' }),
    });

    const seen = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id: page.id });

    expect(seen.sessionBacklinks).toEqual([{ id, number: 1, title: 'Die Brosche' }]);
  });

  it('erscheinen auch, wenn nur ein Beitrag die Seite erwähnt', async () => {
    const table = await aTable();
    const { bed, lyra, morn, campaignId, id } = table;
    const page = await aPageNamedOdalric(table);
    await bed.addContribution.execute({
      actorId: lyra,
      campaignId,
      sessionId: id,
      body: '[[odalric]] ist verdächtig.',
      audience: PARTY,
    });

    const seen = await bed.getWikiPage.execute({ actorId: morn, campaignId, id: page.id });

    expect(seen.sessionBacklinks.map((backlink) => backlink.id)).toEqual([id]);
  });

  it('verraten Mitspielern keine Erwähnung aus einem Geheimblock', async () => {
    const table = await aTable();
    const { bed, mira, lyra, campaignId, id } = table;
    const page = await aPageNamedOdalric(table);
    await bed.updatePlaySession.execute({
      actorId: mira,
      campaignId,
      id,
      version: 1,
      content: content({ report: '> [!sl]\n> [[Odalric]] war dabei.' }),
    });

    const seen = await bed.getWikiPage.execute({ actorId: lyra, campaignId, id: page.id });

    expect(seen.sessionBacklinks).toEqual([]);
  });

  it('verraten keine Erwähnung aus einem privaten Beitrag', async () => {
    const table = await aTable();
    const { bed, lyra, morn, campaignId, id } = table;
    const page = await aPageNamedOdalric(table);
    await bed.addContribution.execute({
      actorId: lyra,
      campaignId,
      sessionId: id,
      body: '[[Odalric]] ist verdächtig.',
      audience: PRIVATE,
    });

    const seen = await bed.getWikiPage.execute({ actorId: morn, campaignId, id: page.id });

    expect(seen.sessionBacklinks).toEqual([]);
  });

  it('folgen einer umbenannten Seite in Bericht und Beitrag', async () => {
    const table = await aTable();
    const { bed, mira, lyra, campaignId, id } = table;
    const page = await aPageNamedOdalric(table);
    await bed.updatePlaySession.execute({
      actorId: lyra,
      campaignId,
      id,
      version: 1,
      content: content({ report: '[[Odalric]]' }),
    });
    await bed.addContribution.execute({
      actorId: lyra,
      campaignId,
      sessionId: id,
      body: '[[Odalric]]',
      audience: PARTY,
    });
    await bed.updateWikiPage.execute({
      actorId: mira,
      campaignId,
      id: page.id,
      version: 1,
      content: { title: 'Odalric Fahl', type: 'NPC', parentId: null, templateId: null, properties: [], body: '' },
    });

    const session = await bed.getPlaySession.execute({ actorId: lyra, campaignId, id });

    expect([session.report, session.contributions[0]?.body]).toEqual(['[[Odalric Fahl]]', '[[Odalric Fahl]]']);
  });
});
