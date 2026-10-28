import type { Edition } from '../campaign/edition';
import type { CharacterClass } from './characterClass';
import type { ContentSource } from './contentSource';
import { slugify } from './slug';

/**
 * Klassen- und Unterklassenmerkmale, Volks-/Speziesmerkmale, Talente und Hintergrundmerkmale – im Katalog
 * zusammen „Fähigkeiten“.
 */
export const FEATURE_KINDS = ['classFeature', 'subclassFeature', 'speciesTrait', 'feat', 'backgroundFeature'] as const;
export type FeatureKind = (typeof FEATURE_KINDS)[number];

/** Talentkategorien der Regelversion 2024; 2014 gibt es nur allgemeine Talente. */
export const FEAT_CATEGORIES = ['origin', 'general', 'fightingStyle', 'epicBoon'] as const;
export type FeatCategory = (typeof FEAT_CATEGORIES)[number];

export interface Feature {
  /** Global eindeutig: `${source}:${slug}` */
  readonly id: string;
  readonly slug: string;
  readonly source: ContentSource;
  readonly edition: Edition;
  readonly name: string;
  readonly kind: FeatureKind;
  /** Wem das Merkmal gehört, zur Anzeige: Klasse, Unterklasse, Volk oder Hintergrund (leer bei Talenten) */
  readonly origin: string;
  readonly characterClass: CharacterClass | null;
  /** Volk bzw. Spezies eines Volksmerkmals; bei Unterarten (2014: „Hochelf“) das übergeordnete Volk („Elf“) */
  readonly species: string | null;
  /** Klassenstufe, ab der das Merkmal gilt; null, wenn die Stufe keine Rolle spielt */
  readonly level: number | null;
  readonly featCategory: FeatCategory | null;
  readonly prerequisite: string | null;
  /** Markdown */
  readonly description: string;
}

/** Talente heißen eindeutig; alle anderen Merkmale werden über ihre Herkunft eindeutig („zwerg-dunkelsicht“). */
export function featureSlug(feature: Pick<Feature, 'kind' | 'origin' | 'name'>): string {
  return slugify(feature.kind === 'feat' ? feature.name : `${feature.origin} ${feature.name}`);
}
