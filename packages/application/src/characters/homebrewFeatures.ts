import { type BuildCatalog, type Character, type Feature, homebrewFeature, type Item } from '@dnd/domain';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import type { Repositories } from '../ports/unitOfWork';
import { buildCatalogFor } from './buildOptions';
import { referencedItems } from './referencedItems';

/** Was Bögen über Katalog und Pakete hinaus brauchen; kommt aus der Transaktion des Aufrufers. */
export interface ReferencedContent {
  readonly given: readonly Item[];
  readonly homebrew: readonly Feature[];
}

export async function referencedContent(
  repositories: Pick<Repositories, 'campaignItems' | 'homebrew'>,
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
  repositories: Pick<Repositories, 'homebrew'>,
  characters: readonly Character[],
): Promise<Feature[]> {
  const viewers = new Map(characters.map((character) => [viewerKey(character), character]));
  const found = await Promise.all(
    [...viewers.values()].map(async (character) => {
      const entries = await repositories.homebrew.findVisible({
        userId: character.ownerId,
        campaignIds: character.campaignId === null ? [] : [character.campaignId],
      });
      return entries.filter((entry) => entry.edition === character.edition);
    }),
  );
  const unique = new Map(found.flat().map((entry) => [entry.id, entry]));
  return [...unique.values()].flatMap((entry) => homebrewFeature(entry) ?? []);
}

/** Der Katalog eines Charakters: SRD und Pakete seiner Regelversion samt dem Homebrew, mit dem er rechnet */
export async function characterCatalogFor(
  catalog: CompendiumCatalog,
  repositories: Pick<Repositories, 'homebrew'>,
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

function viewerKey(character: Character): string {
  return `${character.ownerId}|${character.campaignId ?? ''}|${character.edition}`;
}
