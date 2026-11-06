import { describe, expect, it } from 'vitest';
import { addMember, type Campaign, createCampaign } from '../campaign/campaign';
import { asCampaignId, asPlaySessionId, asSessionContributionId, asUserId } from '../shared/ids';
import { SecretBlockNotAllowedError } from '../wiki/wikiContent';
import {
  createPlaySession,
  InvalidPlaySessionError,
  nextSessionNumber,
  playDateOf,
  type PlaySession,
  type PlaySessionContent,
  playSessionAsSeenBy,
  playSessionWithRenamedLinks,
  revisePlaySession,
} from './playSession';
import {
  canDeleteSessionContribution,
  createSessionContribution,
  reviseSessionContribution,
  type SessionContribution,
  sessionContributionAsSeenBy,
  SessionContributionPermissionError,
} from './sessionContribution';

const NOW = new Date('2026-11-06T18:00:00Z');
const GM = asUserId('gm');
const LYRA = asUserId('lyra');
const MORN = asUserId('morn');

const CAMPAIGN: Campaign = [LYRA, MORN].reduce(
  (campaign, userId) => addMember(campaign, { userId, role: 'player', joinedAt: NOW }),
  createCampaign({
    id: asCampaignId('c-1'),
    name: 'Grabmal',
    description: '',
    edition: '2014',
    gameMasterId: GM,
    createdAt: NOW,
  }),
);

const CONTENT: PlaySessionContent = {
  title: 'Die Brosche',
  playedOn: '2026-10-12',
  inGameDay: '9',
  heroIds: [],
  recap: '',
  report: '',
};

function aSession(): PlaySession {
  return createPlaySession(CAMPAIGN, {
    id: asPlaySessionId('s-1'),
    actorId: LYRA,
    number: 3,
    playedOn: '2026-10-12',
    now: NOW,
  });
}

function revised(actorId = GM, content: Partial<PlaySessionContent> = {}, session = aSession()): PlaySession {
  return revisePlaySession(CAMPAIGN, session, { actorId, content: { ...CONTENT, ...content }, now: NOW });
}

function aContribution(overrides: Partial<SessionContribution> = {}): SessionContribution {
  return {
    ...createSessionContribution(CAMPAIGN, {
      id: asSessionContributionId('b-1'),
      sessionId: asPlaySessionId('s-1'),
      actorId: LYRA,
      body: 'Die Brosche leuchtet.',
      audience: { visibility: 'party', sharedWith: [] },
      now: NOW,
    }),
    ...overrides,
  };
}

describe('playDateOf', () => {
  it('rechnet nach deutscher Zeit, auch wenn der Server anders tickt', () => {
    expect(playDateOf(new Date('2026-11-05T23:30:00Z'))).toBe('2026-11-06');
  });
});

describe('nextSessionNumber', () => {
  it('beginnt bei eins', () => {
    expect(nextSessionNumber([])).toBe(1);
  });

  it('zählt ab der höchsten Nummer weiter, auch wenn dazwischen eine fehlt', () => {
    expect(
      nextSessionNumber([
        { ...aSession(), number: 1 },
        { ...aSession(), number: 3 },
      ]),
    ).toBe(4);
  });
});

describe('revisePlaySession', () => {
  it('lässt jedes Mitglied den Bericht schreiben', () => {
    expect(revised(LYRA, { report: 'Wir kamen an.' }).report).toBe('Wir kamen an.');
  });

  it('lässt den Rückblick nur die Spielleitung schreiben', () => {
    expect(revised(GM, { recap: 'Bisher' }).recap).toBe('Bisher');
  });

  it('ignoriert einen Rückblick von Mitspielern', () => {
    const session = revised(GM, { recap: 'Von der SL' });

    expect(revised(LYRA, { recap: 'Von Lyra' }, session).recap).toBe('Von der SL');
  });

  it('erhält Geheimblöcke im Bericht, wenn Mitspieler speichern', () => {
    const session = revised(GM, { report: 'Offen\n\n> [!sl]\n> Geheim' });

    expect(revised(LYRA, { report: 'Offen ergänzt' }, session).report).toBe('Offen ergänzt\n\n> [!sl]\n> Geheim');
  });

  it('verbietet Mitspielern Geheimblöcke', () => {
    expect(() => revised(LYRA, { report: '> [!sl]\n> Geheim' })).toThrow(SecretBlockNotAllowedError);
  });

  it.each(['12.10.2026', '2026-13-45', ''])('lehnt das Datum „%s“ ab', (playedOn) => {
    expect(() => revised(GM, { playedOn })).toThrow(InvalidPlaySessionError);
  });

  it('merkt sich jeden Helden einmal', () => {
    const hero = 'h-1' as PlaySessionContent['heroIds'][number];

    expect(revised(GM, { heroIds: [hero, hero] }).heroIds).toEqual([hero]);
  });
});

describe('playSessionAsSeenBy', () => {
  const session = revised(GM, { recap: 'R\n\n> [!sl]\n> Geheim', report: 'B\n\n> [!sl]\n> Geheim' });

  it('filtert beide Texte für Mitspieler', () => {
    expect(playSessionAsSeenBy(CAMPAIGN, session, LYRA)).toMatchObject({ recap: 'R', report: 'B' });
  });

  it('zeigt der Spielleitung alles', () => {
    expect(playSessionAsSeenBy(CAMPAIGN, session, GM).report).toBe('B\n\n> [!sl]\n> Geheim');
  });
});

describe('playSessionWithRenamedLinks', () => {
  const rename = { from: 'Odalric', to: 'Odalric Fahl' };

  it('ändert Bericht und Rückblick', () => {
    const session = revised(GM, { recap: '[[Odalric]]', report: '[[Odalric]]' });

    expect(playSessionWithRenamedLinks(session, { rename, now: NOW })).toMatchObject({
      recap: '[[Odalric Fahl]]',
      report: '[[Odalric Fahl]]',
    });
  });

  it('meldet, wenn nichts zu ändern ist', () => {
    expect(playSessionWithRenamedLinks(aSession(), { rename, now: NOW })).toBeNull();
  });
});

describe('Beiträge', () => {
  it('lehnen leeren Text ab', () => {
    const create = () =>
      createSessionContribution(CAMPAIGN, {
        id: asSessionContributionId('b-2'),
        sessionId: asPlaySessionId('s-1'),
        actorId: LYRA,
        body: '  ',
        audience: { visibility: 'party', sharedWith: [] },
        now: NOW,
      });

    expect(create).toThrow();
  });

  it('ändert nur, wer sie geschrieben hat', () => {
    const revise = () =>
      reviseSessionContribution(CAMPAIGN, aContribution(), {
        actorId: GM,
        body: 'Neu',
        audience: { visibility: 'party', sharedWith: [] },
        now: NOW,
      });

    expect(revise).toThrow(SessionContributionPermissionError);
  });

  it('sieht die Spielleitung nicht, wenn sie privat sind', () => {
    const contribution = aContribution({ visibility: 'private' });

    expect(sessionContributionAsSeenBy(CAMPAIGN, contribution, GM)).toBeNull();
  });

  it('sieht die Spielleitung, wenn sie ausgewählt wurde', () => {
    const contribution = aContribution({ visibility: 'selected_users', sharedWith: [GM] });

    expect(sessionContributionAsSeenBy(CAMPAIGN, contribution, GM)?.body).toBe('Die Brosche leuchtet.');
  });

  it('darf die Spielleitung löschen, wenn sie der Gruppe gehören', () => {
    expect(canDeleteSessionContribution(CAMPAIGN, aContribution(), GM)).toBe(true);
  });

  it('darf die Spielleitung nicht löschen, wenn sie ausgewählt wurde', () => {
    const contribution = aContribution({ visibility: 'selected_users', sharedWith: [GM] });

    expect(canDeleteSessionContribution(CAMPAIGN, contribution, GM)).toBe(false);
  });

  it('dürfen andere Mitspieler nicht löschen', () => {
    expect(canDeleteSessionContribution(CAMPAIGN, aContribution(), MORN)).toBe(false);
  });
});
