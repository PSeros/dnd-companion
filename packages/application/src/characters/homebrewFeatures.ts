import {
  type BuildCatalog,
  type CampaignId,
  type Character,
  type Feature,
  type HomebrewEntry,
  homebrewFeature,
  isHomebrewVisibleTo,
  type Item,
} from '@dnd/domain';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import type { ReadRepositories } from '../ports/unitOfWork';
import { buildCatalogFor } from './buildOptions';
import { referencedItems } from './referencedItems';

/** Was Bögen über Katalog und Pakete hinaus brauchen; kommt aus den Repositories des Aufrufers. */
export interface ReferencedContent {
  readonly given: readonly Item[];
  readonly homebrew: readonly Feature[];
}

export async function referencedContent(
  repositories: Pick<ReadRepositories, 'campaignItems' | 'homebrew'>,
  characters: readonly Character[],
): Promise<ReferencedContent> {
  const [given, homebrew] = await Promise.all([
    referencedItems(repositories, characters),
    homebrewFeaturesOf(repositories, characters),
  ]);
  return { given, homebrew };
}

/**
 * Homebrew-Merkmale, mit denen die Bögen rechnen: was der Besitzer selbst angelegt hat und was mit dem Abenteuer des
 * Charakters geteilt ist, jeweils in dessen Regelversion. So zählt ein eigenes Talent am Bogen, in der Kampfleiste und
 * bei der Spielleitung gleich.
 */
export async function homebrewFeaturesOf(
  repositories: Pick<ReadRepositories, 'homebrew'>,
  characters: readonly Character[],
): Promise<Feature[]> {
  if (characters.length === 0) {
    return [];
  }
  const entries = await repositories.homebrew.findVisible({
    ownerIds: [...new Set(characters.map((character) => character.ownerId))],
    campaignIds: [...new Set(characters.flatMap(campaignIdsOf))],
  });
  return homebrewFeaturesFrom(entries, characters);
}

/** Dieselben Merkmale aus schon geladenen Einträgen */
export function homebrewFeaturesFrom(entries: readonly HomebrewEntry[], characters: readonly Character[]): Feature[] {
  return entries
    .filter((entry) =>
      characters.some(
        (character) =>
          entry.edition === character.edition &&
          isHomebrewVisibleTo(entry, { userId: character.ownerId, campaignIds: campaignIdsOf(character) }),
      ),
    )
    .flatMap((entry) => homebrewFeature(entry) ?? []);
}

function campaignIdsOf(character: Character): CampaignId[] {
  return character.campaignId === null ? [] : [character.campaignId];
}

/** Der Katalog eines Charakters: SRD und Pakete seiner Regelversion samt dem Homebrew, mit dem er rechnet */
export async function characterCatalogFor(
  catalog: CompendiumCatalog,
  repositories: Pick<ReadRepositories, 'homebrew'>,
  character: Character,
): Promise<BuildCatalog> {
  const [base, homebrew] = await Promise.all([
    buildCatalogFor(catalog, character.edition),
    homebrewFeaturesOf(repositories, [character]),
  ]);
  return withHomebrewFeatures(base, homebrew);
}

/** Der Katalog samt den Homebrew-Merkmalen aus `homebrewFeaturesOf` */
export function withHomebrewFeatures(catalog: BuildCatalog, features: readonly Feature[]): BuildCatalog {
  return { ...catalog, features: [...catalog.features, ...features] };
}
