import { backgroundFeaturesOf, originFeatOf } from '../compendium/background';
import { classFeaturesOf } from '../compendium/classDescription';
import type { Feature } from '../compendium/feature';
import { type Species, speciesTraitsOf } from '../compendium/species';
import type { CharacterBuild, ClassLevels } from './characterBuild';
import type { BuildCatalog } from './resolvedBuild';

/** Woher ein Merkmal des Charakters stammt – zugleich die Filter im Bogen */
export const CHARACTER_FEATURE_GROUPS = ['class', 'subclass', 'species', 'background', 'feat'] as const;
export type CharacterFeatureGroup = (typeof CHARACTER_FEATURE_GROUPS)[number];

export interface CharacterFeature {
  readonly group: CharacterFeatureGroup;
  readonly feature: Feature;
}

/**
 * Die Merkmale aus dem Kompendium, die der Aufbau mit sich bringt: Klassen- und Unterklassenmerkmale bis zur
 * erreichten Stufe, Merkmale von Volk und Unterart, das Hintergrundmerkmal (2014) und das Herkunftstalent (2024).
 * Eigene Einträge aus dem freien Modus haben (noch) keine Merkmale.
 */
export function characterFeatures(
  build: CharacterBuild,
  catalog: BuildCatalog,
  features: readonly Feature[],
): CharacterFeature[] {
  return [
    ...build.classes.flatMap((levels) => classFeatures(levels, catalog, features)),
    ...speciesFeatures(build, catalog, features),
    ...backgroundFeatures(build, catalog, features),
  ];
}

function classFeatures(levels: ClassLevels, catalog: BuildCatalog, features: readonly Feature[]): CharacterFeature[] {
  const choice = levels.characterClass;
  const entry =
    choice.source === 'compendium' ? catalog.classes.find((candidate) => candidate.id === choice.id) : undefined;
  if (entry === undefined) {
    return [];
  }
  const reached = (feature: Feature) => (feature.level ?? 0) <= levels.level;
  const subclass = features.filter(
    (feature) =>
      feature.kind === 'subclassFeature' &&
      feature.characterClass === entry.key &&
      feature.edition === entry.edition &&
      feature.origin === levels.subclass &&
      reached(feature),
  );
  return [
    ...grouped('class', classFeaturesOf(features, entry).filter(reached)),
    ...grouped(
      'subclass',
      subclass.sort((a, b) => (a.level ?? 0) - (b.level ?? 0)),
    ),
  ];
}

function speciesFeatures(
  build: CharacterBuild,
  catalog: BuildCatalog,
  features: readonly Feature[],
): CharacterFeature[] {
  const { species, subspecies } = build;
  const ids = [species?.source === 'compendium' ? species.id : null, subspecies?.id ?? null];
  const entries = ids.flatMap((id) => catalog.species.filter((entry: Species) => entry.id === id));
  return grouped(
    'species',
    entries.flatMap((entry) => speciesTraitsOf(features, entry)),
  );
}

function backgroundFeatures(
  build: CharacterBuild,
  catalog: BuildCatalog,
  features: readonly Feature[],
): CharacterFeature[] {
  const choice = build.background;
  const entry =
    choice?.source === 'compendium' ? catalog.backgrounds.find((candidate) => candidate.id === choice.id) : undefined;
  if (entry === undefined) {
    return [];
  }
  const feat = originFeatOf(features, entry);
  return [
    ...grouped('background', backgroundFeaturesOf(features, entry)),
    ...grouped('feat', feat === null ? [] : [feat]),
  ];
}

function grouped(group: CharacterFeatureGroup, features: readonly Feature[]): CharacterFeature[] {
  return features.map((feature) => ({ group, feature }));
}
