import { describe, expect, it } from 'vitest';
import { featureFilterFromParams, featureFilterToParams } from './featureFilterParams';

describe('featureFilterFromParams', () => {
  it('liest Art, Klasse, Talentkategorie, Regelversion und Quelle', () => {
    const filter = featureFilterFromParams({
      q: ' wild ',
      art: ['feat', 'classFeature'],
      klasse: 'barbarian',
      kategorie: 'origin',
      regeln: '2024',
      quelle: 'homebrew',
    });

    expect(filter).toEqual({
      query: 'wild',
      edition: '2024',
      sources: ['homebrew'],
      kinds: ['feat', 'classFeature'],
      classes: ['barbarian'],
      featCategories: ['origin'],
    });
  });

  it('liest Völker und Merkmalsgruppen als freie Namen', () => {
    expect(featureFilterFromParams({ volk: ['Elf', ' '], gruppe: 'Schauerliche Anrufung' })).toEqual({
      species: ['Elf'],
      origins: ['Schauerliche Anrufung'],
    });
  });

  it('liest ein Inhaltspaket als Quelle', () => {
    expect(featureFilterFromParams({ quelle: 'phb-2024' })).toEqual({ sources: ['pack:phb-2024'] });
  });

  it('verwirft unbekannte Werte', () => {
    expect(featureFilterFromParams({ art: 'drache', klasse: 'artificer', regeln: '1999', quelle: '../x' })).toEqual({});
  });
});

describe('featureFilterToParams', () => {
  it('schreibt den Filter als URL-Parameter', () => {
    const params = featureFilterToParams({ query: 'rausch', kinds: ['classFeature'], sources: ['srd51', 'srd521'] });

    expect(params.toString()).toBe('q=rausch&quelle=srd&art=classFeature');
  });

  it('schreibt ein Inhaltspaket als dessen Kennung', () => {
    expect(featureFilterToParams({ sources: ['pack:phb-2024'] }).toString()).toBe('quelle=phb-2024');
  });

  it('schreibt Völker und Gruppen', () => {
    const params = featureFilterToParams({ species: ['Elf'], origins: ['Hochelf'] });

    expect(params.toString()).toBe('volk=Elf&gruppe=Hochelf');
  });
});
