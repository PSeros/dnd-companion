import type { Edition, FeatureFilter } from '@dnd/domain';
import { featureFilterToParams } from './featureFilterParams';
import { SCOPE_PARAM } from './urlParams';

export type CompendiumKind =
  'spell' | 'feature' | 'condition' | 'class' | 'species' | 'background' | 'item' | 'monster';

const SECTIONS: Readonly<Record<Exclude<CompendiumKind, 'condition'>, string>> = {
  spell: 'spells',
  feature: 'abilities',
  class: 'classes',
  species: 'species',
  background: 'backgrounds',
  item: 'items',
  monster: 'monsters',
};

/** Klassen, Völker, Hintergründe, Gegenstände und Monster stehen nur im globalen Kompendium. */
const GLOBAL_ONLY: ReadonlySet<CompendiumKind> = new Set(['class', 'species', 'background', 'item', 'monster']);

export interface CompendiumTarget {
  readonly kind: CompendiumKind;
  readonly slug: string;
  readonly edition: Edition;
  /** Im Abenteuer zeigen Links auf dessen Seiten; die Regelversion steht dort fest. */
  readonly campaignId?: string;
}

/**
 * Detailseite eines Eintrags. Global wird die Regelversion mitgegeben, weil derselbe Zauber in beiden Fassungen
 * existieren kann; Zustände stehen gesammelt auf einer Seite mit Anker.
 */
export function compendiumHref(target: CompendiumTarget): string {
  const campaignId = GLOBAL_ONLY.has(target.kind) ? undefined : target.campaignId;
  const base = campaignId === undefined ? '/compendium' : `/campaigns/${campaignId}`;
  const edition = campaignId === undefined ? `?${SCOPE_PARAM.edition}=${target.edition}` : '';
  if (target.kind === 'condition') {
    const page = campaignId === undefined ? 'conditions' : 'rules';
    return `${base}/${page}${edition}#${target.slug}`;
  }
  return `${base}/${SECTIONS[target.kind]}/${target.slug}${edition}`;
}

/** Übersicht eines Katalogs ohne Filter, etwa aller Klassen einer Regelversion */
export function catalogHref(kind: 'class' | 'species' | 'background', edition: Edition): string {
  return `/compendium/${SECTIONS[kind]}?${SCOPE_PARAM.edition}=${edition}`;
}

/** Der Fähigkeiten-Katalog mit gesetzten Filtern, etwa alle Merkmale einer Unterklasse */
export function featureCatalogHref(filter: FeatureFilter): string {
  return `/compendium/abilities?${featureFilterToParams(filter).toString()}`;
}
