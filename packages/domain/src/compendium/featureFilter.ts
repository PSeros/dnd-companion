import type { Edition } from '../campaign/edition';
import type { ContentSource } from './contentSource';
import type { CharacterClass } from './characterClass';
import { type FeatCategory, type Feature, FEATURE_KINDS, type FeatureKind } from './feature';
import { matchesSearch, normalizeSearchText } from './searchText';

/** Leere oder fehlende Kriterien schränken nicht ein; Listen bedeuten „eines davon“. */
export interface FeatureFilter {
  readonly query?: string;
  readonly edition?: Edition;
  /** z. B. nur Homebrew */
  readonly sources?: readonly ContentSource[];
  readonly kinds?: readonly FeatureKind[];
  readonly classes?: readonly CharacterClass[];
  readonly species?: readonly string[];
  /** Merkmalsgruppen nach Herkunft, z. B. eine Unterklasse oder „Schauerliche Anrufung“ */
  readonly origins?: readonly string[];
  readonly featCategories?: readonly FeatCategory[];
}

type Criterion = (feature: Feature, filter: FeatureFilter) => boolean;

const SCOPE: readonly Criterion[] = [
  (feature, filter) => filter.edition === undefined || feature.edition === filter.edition,
  (feature, filter) => anyOf(filter.sources, (source) => feature.source === source),
];

const OWNER: readonly Criterion[] = [
  (feature, filter) => anyOf(filter.classes, (characterClass) => feature.characterClass === characterClass),
  (feature, filter) => anyOf(filter.species, (species) => feature.species === species),
];

const CRITERIA: readonly Criterion[] = [
  ...SCOPE,
  ...OWNER,
  (feature, filter) => anyOf(filter.kinds, (kind) => feature.kind === kind),
  (feature, filter) => anyOf(filter.origins, (origin) => feature.origin === origin),
  (feature, filter) => anyOf(filter.featCategories, (category) => feature.featCategory === category),
  (feature, filter) => filter.query === undefined || matchesSearch(`${feature.name} ${feature.origin}`, filter.query),
];

export function filterFeatures(features: readonly Feature[], filter: FeatureFilter): readonly Feature[] {
  const matching = matchingAll(features, filter, CRITERIA);
  return [...matching].sort(featureOrder(filter.query));
}

/** Wählbare Werte für Filter, deren Optionen aus den Daten kommen */
export interface FeatureFacets {
  /** Völker bzw. Spezies in Regelversion und Quelle */
  readonly species: readonly string[];
  /** Merkmalsgruppen der gewählten Klassen oder Völker; leer, solange keine gewählt sind */
  readonly origins: readonly string[];
}

/** Gewählte Werte bleiben wählbar, damit man sie auch dann abwählen kann, wenn sie nicht mehr passen. */
export function featureFacets(features: readonly Feature[], filter: FeatureFilter): FeatureFacets {
  const inScope = matchingAll(features, filter, SCOPE);
  const species = inScope.flatMap((feature) => (feature.species === null ? [] : [feature.species]));
  const ownerChosen = (filter.classes?.length ?? 0) > 0 || (filter.species?.length ?? 0) > 0;
  const owned = ownerChosen ? matchingAll(inScope, filter, OWNER) : [];
  return {
    species: distinct([...species, ...(filter.species ?? [])]).sort(byName),
    origins: originsInKindOrder([...owned, ...(filter.origins ?? []).map(asLooseOrigin)]),
  };
}

function matchingAll(features: readonly Feature[], filter: FeatureFilter, criteria: readonly Criterion[]): Feature[] {
  return features.filter((feature) => criteria.every((criterion) => criterion(feature, filter)));
}

/** Gruppen nach Art (Klassenmerkmale vor Unterklassen …), innerhalb einer Art alphabetisch */
function originsInKindOrder(features: readonly Pick<Feature, 'kind' | 'origin'>[]): string[] {
  const rank = new Map<string, number>();
  for (const { kind, origin } of features.filter((feature) => feature.origin !== '')) {
    rank.set(origin, Math.min(rank.get(origin) ?? Infinity, FEATURE_KINDS.indexOf(kind)));
  }
  return [...rank].sort((a, b) => a[1] - b[1] || byName(a[0], b[0])).map(([origin]) => origin);
}

/** Eine gewählte Gruppe ohne passendes Merkmal steht hinten. */
function asLooseOrigin(origin: string): Pick<Feature, 'kind' | 'origin'> {
  return { kind: FEATURE_KINDS[FEATURE_KINDS.length - 1] ?? 'backgroundFeature', origin };
}

function distinct(values: readonly string[]): string[] {
  return [...new Set(values)];
}

function byName(a: string, b: string): number {
  return a.localeCompare(b, 'de');
}

function anyOf<T>(wanted: readonly T[] | undefined, matches: (value: T) => boolean): boolean {
  return wanted === undefined || wanted.length === 0 || wanted.some(matches);
}

/** Treffer am Namensanfang zuerst, dann nach Herkunft, Stufe und Name */
function featureOrder(query: string | undefined): (a: Feature, b: Feature) => number {
  const prefix = normalizeSearchText(query ?? '');
  const rank = (feature: Feature) => (prefix !== '' && normalizeSearchText(feature.name).startsWith(prefix) ? 0 : 1);
  return (a, b) =>
    rank(a) - rank(b) ||
    a.origin.localeCompare(b.origin, 'de') ||
    (a.level ?? 0) - (b.level ?? 0) ||
    a.name.localeCompare(b.name, 'de');
}
