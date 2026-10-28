import { describe, expect, it } from 'vitest';
import { campaignIdFromPath, hitHref } from './searchResults';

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
