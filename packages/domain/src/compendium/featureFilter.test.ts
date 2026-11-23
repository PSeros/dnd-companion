import { describe, expect, it } from 'vitest';
import { NO_ENTRY_MECHANICS } from './entryMechanics';
import type { Feature } from './feature';
import { featureFacets, filterFeatures } from './featureFilter';

function aFeature(changes: Partial<Feature>): Feature {
  return {
    id: '2014:x',
    slug: 'x',
    source: 'srd51',
    edition: '2014',
    name: 'Merkmal',
    kind: 'classFeature',
    origin: 'Barbar',
    characterClass: 'barbarian',
    species: null,
    level: 1,
    featCategory: null,
    prerequisite: null,
    abilityIncrease: [],
    choice: null,
    effects: [],
    uses: null,
    mechanics: NO_ENTRY_MECHANICS,
    description: '',
    ...changes,
  };
}

const rage = aFeature({ name: 'Kampfrausch', level: 1 });
const recklessAttack = aFeature({ name: 'Rücksichtsloser Angriff', level: 2 });
const frenzy = aFeature({ name: 'Raserei', kind: 'subclassFeature', origin: 'Pfad des Berserkers', level: 3 });
const darkvision = aFeature({
  name: 'Dunkelsicht',
  kind: 'speciesTrait',
  origin: 'Zwerg',
  characterClass: null,
  species: 'Zwerg',
  level: null,
});
const dwarvenToughness = aFeature({
  name: 'Zähigkeit der Zwerge',
  kind: 'speciesTrait',
  origin: 'Hügelzwerg',
  characterClass: null,
  species: 'Zwerg',
  level: null,
});
const alert = aFeature({
  name: 'Wachsam',
  kind: 'feat',
  origin: '',
  characterClass: null,
  level: null,
  edition: '2024',
  featCategory: 'origin',
});

const ALL = [darkvision, alert, frenzy, recklessAttack, rage];

describe('filterFeatures', () => {
  it('filtert nach Art', () => {
    expect(filterFeatures(ALL, { kinds: ['speciesTrait'] })).toEqual([darkvision]);
  });

  it('filtert nach Klasse', () => {
    expect(filterFeatures(ALL, { classes: ['barbarian'] }).map((feature) => feature.name)).toEqual([
      'Kampfrausch',
      'Rücksichtsloser Angriff',
      'Raserei',
    ]);
  });

  it('filtert nach Regelversion und Talentkategorie', () => {
    expect(filterFeatures(ALL, { edition: '2024', featCategories: ['origin'] })).toEqual([alert]);
  });

  it('filtert nach Quelle', () => {
    const homebrew = aFeature({ name: 'Feenflügel', source: 'homebrew' });

    expect(filterFeatures([...ALL, homebrew], { sources: ['homebrew'] })).toEqual([homebrew]);
  });

  it('filtert nach Volk – Merkmale der Unterart gehören dazu', () => {
    expect(filterFeatures([...ALL, dwarvenToughness], { species: ['Zwerg'] })).toEqual([dwarvenToughness, darkvision]);
  });

  it('filtert nach Merkmalsgruppe, z. B. einer Unterklasse', () => {
    expect(filterFeatures(ALL, { origins: ['Pfad des Berserkers'] })).toEqual([frenzy]);
  });

  it('findet auch über die Herkunft', () => {
    expect(filterFeatures(ALL, { query: 'berserker' })).toEqual([frenzy]);
  });

  it('stellt Treffer am Namensanfang nach vorn', () => {
    expect(
      filterFeatures(ALL, { query: 'r' })
        .map((feature) => feature.name)
        .slice(0, 2),
    ).toEqual(['Rücksichtsloser Angriff', 'Raserei']);
  });
});

describe('featureFacets', () => {
  const tiefling = aFeature({
    name: 'Höllische Resistenz',
    kind: 'speciesTrait',
    origin: 'Tiefling',
    characterClass: null,
    species: 'Tiefling',
    edition: '2024',
  });
  const invocation = aFeature({
    name: 'Qualvoller Strahl',
    origin: 'Schauerliche Anrufung',
    characterClass: 'warlock',
  });
  const pactMagic = aFeature({ name: 'Paktmagie', origin: 'Hexenmeister', characterClass: 'warlock' });
  const fiend = aFeature({
    name: 'Segen des Dunklen',
    kind: 'subclassFeature',
    origin: 'Der Unhold',
    characterClass: 'warlock',
  });
  const FEATURES = [...ALL, dwarvenToughness, tiefling, invocation, fiend, pactMagic];

  it('bietet die Völker der gewählten Regelversion an', () => {
    expect(featureFacets(FEATURES, { edition: '2014' }).species).toEqual(['Zwerg']);
  });

  it('bietet Gruppen erst an, wenn eine Klasse oder ein Volk gewählt ist', () => {
    expect(featureFacets(FEATURES, {}).origins).toEqual([]);
  });

  it('bietet die Gruppen der gewählten Klasse an, Klassenmerkmale vor Unterklassen', () => {
    expect(featureFacets(FEATURES, { classes: ['warlock'] }).origins).toEqual([
      'Hexenmeister',
      'Schauerliche Anrufung',
      'Der Unhold',
    ]);
  });

  it('bietet die Unterarten des gewählten Volkes an', () => {
    expect(featureFacets(FEATURES, { species: ['Zwerg'] }).origins).toEqual(['Hügelzwerg', 'Zwerg']);
  });

  it('behält gewählte Werte, auch wenn sie nicht mehr passen', () => {
    const facets = featureFacets(FEATURES, { edition: '2024', species: ['Zwerg'], origins: ['Hügelzwerg'] });

    expect(facets).toEqual({ species: ['Tiefling', 'Zwerg'], origins: ['Hügelzwerg'] });
  });
});
