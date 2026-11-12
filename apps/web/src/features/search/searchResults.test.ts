import { describe, expect, it } from 'vitest';
import { asCampaignId } from '@dnd/domain';
import { campaignIdFromPath, contentHitHref, groupLimitsOf, hitHref, moreParamOf } from './searchResults';

const CAMPAIGN = '0b7d8c4e-2f1a-4c3b-9d5e-6f7a8b9c0d1e';

describe('campaignIdFromPath', () => {
  it('erkennt Seiten eines Abenteuers', () => {
    expect(campaignIdFromPath(`/campaigns/${CAMPAIGN}/spells`)).toBe(CAMPAIGN);
  });

  it('liefert außerhalb eines Abenteuers nichts', () => {
    expect(campaignIdFromPath('/campaigns/new')).toBeUndefined();
  });
});

describe('hitHref', () => {
  const hit = {
    kind: 'feature',
    slug: 'wachsam',
    name: 'Wachsam',
    edition: '2024',
    homebrew: false,
    level: null,
    origin: null,
  } as const;

  it('verlinkt global mit Regelversion', () => {
    expect(hitHref(hit)).toBe('/compendium/abilities/wachsam?regeln=2024');
  });

  it('verlinkt im Abenteuer auf dessen Seiten', () => {
    expect(hitHref(hit, CAMPAIGN)).toBe(`/campaigns/${CAMPAIGN}/abilities/wachsam`);
  });
});

describe('contentHitHref', () => {
  const hit = {
    id: 'treffer',
    campaignId: asCampaignId(CAMPAIGN),
    campaignName: 'Der Schwarze Turm',
    title: 'Schlüssel & Kette',
    number: null,
    excerpt: '',
  };

  it('führt zur Wiki-Seite', () => {
    expect(contentHitHref({ ...hit, kind: 'wikiPage' }, 'kette')).toBe(`/campaigns/${CAMPAIGN}/wiki/treffer`);
  });

  it('führt zur Session', () => {
    expect(contentHitHref({ ...hit, kind: 'session' }, 'kette')).toBe(`/campaigns/${CAMPAIGN}/sessions/treffer`);
  });

  it('öffnet für eine Notiz die Pinnwand, gefiltert auf ihren Titel', () => {
    expect(contentHitHref({ ...hit, kind: 'note' }, 'kette')).toBe(
      `/campaigns/${CAMPAIGN}/notes?suche=Schl%C3%BCssel%20%26%20Kette`,
    );
  });

  it('filtert bei einer Notiz ohne Titel nach dem Suchwort', () => {
    expect(contentHitHref({ ...hit, kind: 'note', title: '' }, 'kette')).toBe(
      `/campaigns/${CAMPAIGN}/notes?suche=kette`,
    );
  });
});

describe('Weitere Treffer je Art', () => {
  it('schreibt die gewünschten Mengen in einen Parameter', () => {
    expect(moreParamOf({ monster: 25, spell: 45 })).toBe('monster:25,spell:45');
  });

  it('liest die Menge einer Art', () => {
    expect(groupLimitsOf('monster:25,spell:45')('spell')).toBe(45);
  });

  it('zeigt ohne Wunsch die ersten sechs', () => {
    expect(groupLimitsOf(null)('monster')).toBe(6);
  });

  it('begrenzt zu große Wünsche', () => {
    expect(groupLimitsOf('monster:99999')('monster')).toBe(200);
  });

  it('übergeht Unlesbares', () => {
    expect(groupLimitsOf('monster:viele')('monster')).toBe(6);
  });
});
