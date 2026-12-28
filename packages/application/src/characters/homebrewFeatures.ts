import {
  type BuildCatalog,
  type CampaignId,
  type Character,
  type Feature,
  type HomebrewEntry,
  homebrewFeature,
  homebrewMonster,
  isHomebrewVisibleTo,
  type Item,
  type Monster,
  referencedHomebrewCreatureIds,
} from '@dnd/domain';
import { visibleHomebrew, withHomebrewMonsters } from '../compendium/visibleCompendium';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';
import type { ReadRepositories } from '../ports/unitOfWork';
import { buildCatalogFor } from './buildOptions';
import { referencedItems } from './referencedItems';

/** Was Bögen über Katalog und Pakete hinaus brauchen; kommt aus den Repositories des Aufrufers. */
export interface ReferencedContent {
  readonly given: readonly Item[];
  readonly homebrew: readonly Feature[];
  /** Homebrew-Kreaturen, die Favorit oder Gestalt sind */
  readonly creatures: readonly Monster[];
}

export async function referencedContent(
  repositories: Pick<ReadRepositories, 'campaignItems' | 'homebrew'>,
  characters: readonly Character[],
): Promise<ReferencedContent> {
  const [given, homebrew, creatures] = await Promise.all([
    referencedItems(repositories, characters),
    homebrewFeaturesOf(repositories, characters),
    referencedCreatures(repositories, characters),
  ]);
  return { given, homebrew, creatures };
}

/** Über ihre Kennung, also auch geheime und nicht mehr geteilte: Wer eine Kreatur hat, behält sie. */
export async function referencedCreatures(
  repositories: Pick<ReadRepositories, 'homebrew'>,
  characters: readonly Character[],
): Promise<readonly Monster[]> {
  const ids = [...new Set(characters.flatMap(referencedHomebrewCreatureIds))];
  const entries = ids.length === 0 ? [] : await repositories.homebrew.findByIds(ids);
  return entries.flatMap((entry) => homebrewMonster(entry) ?? []);
}

/** Das Bestiarium eines Charakters: Katalog, Homebrew, das der Besitzer sieht, und was der Charakter schon hat */
export async function bestiaryOf(
  catalog: CompendiumCatalog,
  repositories: Pick<ReadRepositories, 'campaigns' | 'homebrew'>,
  character: Character,
): Promise<readonly Monster[]> {
  const [monsters, visible, kept] = await Promise.all([
    catalog.monsters(),
    visibleHomebrew(repositories, { viewerId: character.ownerId }),
    referencedCreatures(repositories, [character]),
  ]);
  return withKeptCreatures(withHomebrewMonsters(monsters, visible.entries), kept);
}

export function withKeptCreatures(monsters: readonly Monster[], kept: readonly Monster[]): readonly Monster[] {
  const missing = kept.filter(({ id }) => !monsters.some((monster) => monster.id === id));
  return missing.length === 0 ? monsters : [...monsters, ...missing];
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
