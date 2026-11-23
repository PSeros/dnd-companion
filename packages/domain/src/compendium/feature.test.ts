import { describe, expect, it } from 'vitest';
import { NO_ENTRY_MECHANICS } from './entryMechanics';
import { type Feature, featureSlug, hasMechanics, keepingMechanics, NO_MECHANICS } from './feature';

const aFeature = (changes: Pick<Feature, 'name'>): Feature => ({
  id: `2014:paladin-${changes.name.toLowerCase()}`,
  slug: `paladin-${changes.name.toLowerCase()}`,
  source: 'srd51',
  edition: '2014',
  kind: 'classFeature',
  origin: 'Paladin',
  characterClass: 'paladin',
  species: null,
  level: 2,
  featCategory: null,
  prerequisite: null,
  abilityIncrease: [],
  description: 'SRD-Text',
  ...NO_MECHANICS,
  ...changes,
});

describe('featureSlug', () => {
  it('macht Merkmale über ihre Herkunft eindeutig', () => {
    expect(featureSlug({ kind: 'speciesTrait', origin: 'Zwerg', name: 'Dunkelsicht' })).toBe('zwerg-dunkelsicht');
  });

  it('benennt Talente nur nach ihrem Namen', () => {
    expect(featureSlug({ kind: 'feat', origin: '', name: 'Ringer' })).toBe('ringer');
  });
});

describe('hasMechanics', () => {
  it('Given nur einen Schalter, Then hat das Merkmal Mechanik', () => {
    const feature = {
      ...aFeature({ name: 'Schalter' }),
      mechanics: { ...NO_ENTRY_MECHANICS, toggles: [{ changes: [] }] },
    };

    expect(hasMechanics(feature)).toBe(true);
  });
});

describe('keepingMechanics', () => {
  it('Given ein Paketmerkmal ohne Mechanik, When es das SRD ersetzt, Then bleiben die Wirkungen des SRD', () => {
    const mechanics = { ...NO_ENTRY_MECHANICS, toggles: [{ changes: [] }] };
    const srd = { ...aFeature({ name: 'Wut' }), mechanics };
    const pack = { ...aFeature({ name: 'Wut' }), source: 'pack:vault' as const };

    const [result] = keepingMechanics([srd], [pack]);

    expect(result?.mechanics).toEqual(mechanics);
  });

  it('Given ein Paketmerkmal ohne Mechanik mit gleicher Kennung, When es das SRD ersetzt, Then bleibt die Wahl des SRD', () => {
    const choice = {
      source: { kind: 'options', origin: 'Kampfstil', names: null },
      count: { kind: 'fixed', count: 1 },
      swappable: false,
    } as const;
    const srd = { ...aFeature({ name: 'Kampfstil' }), choice };
    const pack = { ...aFeature({ name: 'Kampfstil' }), source: 'pack:vault' as const, description: 'Eigener Text' };

    const [result] = keepingMechanics([srd], [pack]);

    expect([result?.description, result?.choice]).toEqual(['Eigener Text', choice]);
  });
});
