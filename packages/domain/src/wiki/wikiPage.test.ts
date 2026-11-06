import { describe, expect, it } from 'vitest';
import { addMember, type Campaign, createCampaign, NotCampaignMemberError } from '../campaign/campaign';
import type { AudienceChoice } from '../content/visibility';
import { asCampaignId, asUserId, asWikiPageId, type UserId } from '../shared/ids';
import { InvalidWikiContentError, SecretBlockNotAllowedError } from './wikiContent';
import {
  canManageWikiPage,
  assertNoWikiPageCycle,
  changeWikiPageAudience,
  createWikiPage,
  reviseWikiPage,
  type WikiPage,
  type WikiPageContent,
  WikiPagePermissionError,
  wikiPageAsSeenBy,
} from './wikiPage';

const NOW = new Date('2026-11-05T18:00:00Z');
const GM = asUserId('gm');
const LYRA = asUserId('lyra');
const MORN = asUserId('morn');
const STRANGER = asUserId('stranger');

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

const CONTENT: WikiPageContent = {
  title: 'Odalric',
  type: 'NPC',
  parentId: null,
  templateId: null,
  properties: [],
  body: 'Schmuggler',
};
const PARTY: AudienceChoice = { visibility: 'party', sharedWith: [] };

function aPage(
  overrides: {
    readonly actorId?: UserId;
    readonly content?: Partial<WikiPageContent>;
    readonly audience?: AudienceChoice;
  } = {},
): WikiPage {
  return createWikiPage(CAMPAIGN, {
    id: asWikiPageId('p-1'),
    actorId: overrides.actorId ?? GM,
    content: { ...CONTENT, ...overrides.content },
    audience: overrides.audience ?? PARTY,
    now: NOW,
  });
}

describe('createWikiPage', () => {
  it('merkt sich den Verfasser', () => {
    expect(aPage({ actorId: LYRA }).authorId).toBe(LYRA);
  });

  it('lehnt einen leeren Titel ab', () => {
    expect(() => aPage({ content: { title: '  ' } })).toThrow(InvalidWikiContentError);
  });

  it('nimmt ohne Typ „Sonstiges“', () => {
    expect(aPage({ content: { type: ' ' } }).type).toBe('Sonstiges');
  });

  it('verwirft Steckbrief-Zeilen ohne Namen', () => {
    const properties = [
      { key: ' Volk ', value: ' Halbelf ' },
      { key: '', value: 'verwaist' },
    ];

    expect(aPage({ content: { properties } }).properties).toEqual([{ key: 'Volk', value: 'Halbelf' }]);
  });

  it('erlaubt der Spielleitung Geheimblöcke', () => {
    expect(aPage({ content: { body: '> [!sl]\n> Geheim' } }).body).toBe('> [!sl]\n> Geheim');
  });

  it('verbietet Mitspielern Geheimblöcke', () => {
    expect(() => aPage({ actorId: LYRA, content: { body: '> [!sl]\n> Geheim' } })).toThrow(SecretBlockNotAllowedError);
  });

  it('wirft Nichtmitglieder ab', () => {
    expect(() => aPage({ actorId: STRANGER })).toThrow(NotCampaignMemberError);
  });

  it('macht eine Auswahl ohne Personen privat', () => {
    const page = aPage({ actorId: LYRA, audience: { visibility: 'selected_users', sharedWith: [] } });

    expect(page.visibility).toBe('private');
  });

  it('nimmt nur Mitglieder in die Auswahl und den Verfasser nicht', () => {
    const page = aPage({
      actorId: LYRA,
      audience: { visibility: 'selected_users', sharedWith: [LYRA, MORN, STRANGER] },
    });

    expect(page.sharedWith).toEqual([MORN]);
  });

  it('vergisst die Auswahl bei anderen Sichtbarkeiten', () => {
    const page = aPage({ actorId: LYRA, audience: { visibility: 'private', sharedWith: [MORN] } });

    expect(page.sharedWith).toEqual([]);
  });
});

describe('reviseWikiPage', () => {
  const secretPage = aPage({ content: { body: 'Vorher\n\n> [!sl]\n> Geheim\n\nNachher' } });

  it('erhält Geheimblöcke, wenn ein Mitspieler speichert', () => {
    const revised = reviseWikiPage(CAMPAIGN, secretPage, {
      actorId: LYRA,
      content: { ...CONTENT, body: 'Vorher\n\nNachher ergänzt' },
      fields: null,
      now: NOW,
    });

    expect(revised.body).toBe('Vorher\n\n> [!sl]\n> Geheim\n\nNachher ergänzt');
  });

  it('lässt die Spielleitung Geheimblöcke löschen', () => {
    const revised = reviseWikiPage(CAMPAIGN, secretPage, {
      actorId: GM,
      content: { ...CONTENT, body: 'Vorher\n\nNachher' },
      fields: null,
      now: NOW,
    });

    expect(revised.body).toBe('Vorher\n\nNachher');
  });

  it('verbietet Mitspielern neue Geheimblöcke', () => {
    const revise = () =>
      reviseWikiPage(CAMPAIGN, secretPage, {
        actorId: LYRA,
        content: { ...CONTENT, body: '> [!sl]\n> Neu' },
        fields: null,
        now: NOW,
      });

    expect(revise).toThrow(SecretBlockNotAllowedError);
  });
});

describe('reviseWikiPage und der Steckbrief', () => {
  it('nimmt Werte nur für Felder der Vorlage an und behält ausgeblendete', () => {
    const page = aPage({ content: { properties: [{ key: 'Gelöscht', value: 'bleibt' }] } });

    const revised = reviseWikiPage(CAMPAIGN, page, {
      actorId: LYRA,
      content: {
        ...CONTENT,
        properties: [
          { key: 'Volk', value: 'Halbelf' },
          { key: 'Erfunden', value: 'nein' },
        ],
      },
      fields: [{ key: 'Volk', value: '' }],
      now: NOW,
    });

    expect(revised.properties).toEqual([
      { key: 'Volk', value: 'Halbelf' },
      { key: 'Gelöscht', value: 'bleibt' },
    ]);
  });
});

describe('wikiPageAsSeenBy', () => {
  const secretPage = aPage({ content: { body: 'Offen\n\n> [!sl]\n> Geheim' } });

  it('entfernt Geheimblöcke für Mitspieler', () => {
    expect(wikiPageAsSeenBy(CAMPAIGN, secretPage, LYRA)?.body).toBe('Offen');
  });

  it('zeigt der Spielleitung alles', () => {
    expect(wikiPageAsSeenBy(CAMPAIGN, secretPage, GM)?.body).toBe('Offen\n\n> [!sl]\n> Geheim');
  });

  it('verbirgt private Seiten auch vor der Spielleitung', () => {
    const page = aPage({ actorId: LYRA, audience: { visibility: 'private', sharedWith: [] } });

    expect(wikiPageAsSeenBy(CAMPAIGN, page, GM)).toBeNull();
  });

  it('zeigt private Seiten der Spielleitung auch ihr selbst', () => {
    const page = aPage({ audience: { visibility: 'private', sharedWith: [] } });

    expect(wikiPageAsSeenBy(CAMPAIGN, page, GM)?.title).toBe('Odalric');
  });

  it('verbirgt private Seiten der Spielleitung vor Mitspielern', () => {
    const page = aPage({ audience: { visibility: 'private', sharedWith: [] } });

    expect(wikiPageAsSeenBy(CAMPAIGN, page, LYRA)).toBeNull();
  });
});

describe('canManageWikiPage', () => {
  it('erlaubt es dem Verfasser', () => {
    expect(canManageWikiPage(CAMPAIGN, aPage({ actorId: LYRA }), LYRA)).toBe(true);
  });

  it('erlaubt es der Spielleitung bei Seiten der Gruppe', () => {
    expect(canManageWikiPage(CAMPAIGN, aPage({ actorId: LYRA }), GM)).toBe(true);
  });

  it('erlaubt es anderen Mitspielern nicht', () => {
    expect(canManageWikiPage(CAMPAIGN, aPage({ actorId: LYRA }), MORN)).toBe(false);
  });
});

describe('changeWikiPageAudience', () => {
  it('macht eine Seite privat, ohne den Verfasser zu ändern', () => {
    const changed = changeWikiPageAudience(CAMPAIGN, aPage({ actorId: LYRA }), {
      actorId: GM,
      audience: { visibility: 'private', sharedWith: [] },
      now: NOW,
    });

    expect(changed.authorId).toBe(LYRA);
  });

  it('verbietet es anderen Mitspielern', () => {
    const change = () =>
      changeWikiPageAudience(CAMPAIGN, aPage({ actorId: LYRA }), {
        actorId: MORN,
        audience: { visibility: 'private', sharedWith: [] },
        now: NOW,
      });

    expect(change).toThrow(WikiPagePermissionError);
  });
});

describe('assertNoWikiPageCycle', () => {
  const a = { ...aPage(), id: asWikiPageId('a') };
  const b = { ...aPage(), id: asWikiPageId('b'), parentId: asWikiPageId('a') };

  it('erlaubt eine Seite ohne Elternseite', () => {
    expect(() => assertNoWikiPageCycle([a, b], { pageId: a.id, parentId: null })).not.toThrow();
  });

  it('verbietet die Seite als ihre eigene Elternseite', () => {
    expect(() => assertNoWikiPageCycle([a], { pageId: a.id, parentId: a.id })).toThrow(InvalidWikiContentError);
  });

  it('verbietet den Umweg über ein Kind', () => {
    expect(() => assertNoWikiPageCycle([a, b], { pageId: a.id, parentId: b.id })).toThrow(InvalidWikiContentError);
  });
});
