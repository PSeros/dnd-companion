import { describe, expect, it } from 'vitest';
import { compendiumHref, featureCatalogHref } from './compendiumLinks';

describe('compendiumHref', () => {
  it('gibt im globalen Kompendium die Regelversion mit', () => {
    expect(compendiumHref({ kind: 'spell', slug: 'feuerball', edition: '2024' })).toBe(
      '/compendium/spells/feuerball?regeln=2024',
    );
  });

  it('verlinkt Fähigkeiten im Abenteuer ohne Regelversion', () => {
    expect(compendiumHref({ kind: 'feature', slug: 'barbar-kampfrausch', edition: '2014', campaignId: 'abc' })).toBe(
      '/campaigns/abc/abilities/barbar-kampfrausch',
    );
  });

  it('verlinkt Zustände als Anker auf der Zustandsseite', () => {
    expect(compendiumHref({ kind: 'condition', slug: 'vergiftet', edition: '2014' })).toBe(
      '/compendium/conditions?regeln=2014#vergiftet',
    );
  });

  it('verlinkt Zustände im Abenteuer auf dessen Regelseite', () => {
    expect(compendiumHref({ kind: 'condition', slug: 'vergiftet', edition: '2024', campaignId: 'abc' })).toBe(
      '/campaigns/abc/rules#vergiftet',
    );
  });

  it('verlinkt Klassen auch aus einem Abenteuer ins globale Kompendium', () => {
    expect(compendiumHref({ kind: 'class', slug: 'barbar', edition: '2024', campaignId: 'abc' })).toBe(
      '/compendium/classes/barbar?regeln=2024',
    );
  });
});

describe('featureCatalogHref', () => {
  it('setzt Klasse, Gruppe und Regelversion als Filter', () => {
    expect(featureCatalogHref({ edition: '2014', classes: ['barbarian'], origins: ['Pfad des Berserkers'] })).toBe(
      '/compendium/abilities?regeln=2014&klasse=barbarian&gruppe=Pfad+des+Berserkers',
    );
  });
});
