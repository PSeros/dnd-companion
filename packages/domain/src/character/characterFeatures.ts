import { backgroundFeaturesOf, originFeatOf } from '../compendium/background';
import { classFeaturesOf } from '../compendium/classDescription';
import { type Feature, picksFeatures } from '../compendium/feature';
import { type Species, speciesTraitsOf } from '../compendium/species';
import type { BuildCatalog, CharacterBuild, ClassLevels } from './characterBuild';
import { characterLevelOf } from './characterLevel';

/** Woher ein Merkmal des Charakters stammt – zugleich die Filter im Bogen */
export const CHARACTER_FEATURE_GROUPS = ['class', 'subclass', 'species', 'background', 'feat'] as const;
export type CharacterFeatureGroup = (typeof CHARACTER_FEATURE_GROUPS)[number];

export interface CharacterFeature {
  readonly group: CharacterFeatureGroup;
  readonly feature: Feature;
}

/**
 * Die Merkmale aus dem Kompendium, die der Aufbau mit sich bringt: Klassen- und Unterklassenmerkmale bis zur
 * erreichten Stufe, Merkmale von Volk und Unterart (manche erst ab einer Charakterstufe), das Hintergrundmerkmal
 * (2014), das Herkunftstalent (2024) und die Talente der Stufenaufstiege – jeweils mit dem, was dazu gewählt ist.
 * Eigene Einträge aus dem freien Modus haben (noch) keine Merkmale.
 */
export function characterFeatures(
  build: CharacterBuild,
  catalog: BuildCatalog,
  features: readonly Feature[],
): CharacterFeature[] {
  const owned = [
    ...build.classes.flatMap((levels) => classFeatures(levels, catalog, features)),
    ...speciesFeatures(build, catalog, features),
    ...backgroundFeatures(build, catalog, features),
    ...levelUpFeats(build, features),
  ];
  return owned.flatMap((entry) => [entry, ...chosenFor(entry, { build, features })]);
}

/**
 * Gewählte Optionen und Talente stehen direkt nach dem Merkmal, das die Wahl stellt (Kampfstil → Verteidigung), samt
 * dem, was sie selbst wählen lassen (Lektionen der Ältesten → Herkunftstalent).
 */
function chosenFor(
  { group, feature }: CharacterFeature,
  context: {
    readonly build: CharacterBuild;
    readonly features: readonly Feature[];
    /** Was auf dem Weg schon gewählt ist; eine Wahl im Kreis endet dort */
    readonly seen?: ReadonlySet<string>;
  },
): CharacterFeature[] {
  if (feature.choice === null || !picksFeatures(feature.choice.source)) {
    return [];
  }
  const seen = new Set([...(context.seen ?? []), feature.id]);
  const picks = context.build.featureChoices.find((selection) => selection.featureId === feature.id)?.picks ?? [];
  const chosen = grouped(
    group,
    picks.flatMap((pick) =>
      context.features.filter((candidate) => candidate.id === pick.id && !seen.has(candidate.id)),
    ),
  );
  return chosen.flatMap((entry) => [entry, ...chosenFor(entry, { ...context, seen })]);
}

/** Talente aus Stufenaufstiegen; die Attributswerterhöhung steht schon bei den Klassenmerkmalen. */
function levelUpFeats(build: CharacterBuild, features: readonly Feature[]): CharacterFeature[] {
  const ids = build.classes.flatMap(({ levelUps }) =>
    levelUps.flatMap(({ feat }) => (feat?.kind === 'feat' ? [feat.id] : [])),
  );
  return grouped(
    'feat',
    ids.flatMap((id) => features.filter((feature) => feature.id === id)),
  );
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
  const level = characterLevelOf(build);
  return grouped(
    'species',
    entries.flatMap((entry) => speciesTraitsOf(features, entry)).filter((trait) => (trait.level ?? 0) <= level),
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
