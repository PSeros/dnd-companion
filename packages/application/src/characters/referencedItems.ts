import {
  type Character,
  homebrewItem,
  type Item,
  itemOfCampaignItem,
  referencedCampaignItemIds,
  referencedHomebrewItemIds,
} from '@dnd/domain';
import type { CampaignItemRepository } from '../ports/campaignItemRepository';
import type { HomebrewRepository } from '../ports/homebrewRepository';

/**
 * Gegenstände der Spielleitung und Homebrew-Gegenstände, auf die Inventare verweisen – über ihre Kennung, also auch
 * geheime und nicht mehr geteilte: Wer einen Gegenstand hat, behält ihn.
 */
export async function referencedItems(
  repositories: { readonly campaignItems: CampaignItemRepository; readonly homebrew: HomebrewRepository },
  characters: readonly Pick<Character, 'inventory'>[],
): Promise<Item[]> {
  const unique = <T>(ids: readonly T[]) => [...new Set(ids)];
  const campaignIds = unique(characters.flatMap((character) => referencedCampaignItemIds(character.inventory)));
  const homebrewIds = unique(characters.flatMap((character) => referencedHomebrewItemIds(character.inventory)));
  const [campaignItems, homebrew] = await Promise.all([
    campaignIds.length === 0 ? [] : repositories.campaignItems.findByIds(campaignIds),
    Promise.all(homebrewIds.map((id) => repositories.homebrew.findById(id))),
  ]);
  return [
    ...campaignItems.map(itemOfCampaignItem),
    ...homebrew.flatMap((entry) => (entry === null ? [] : (homebrewItem(entry) ?? []))),
  ];
}
