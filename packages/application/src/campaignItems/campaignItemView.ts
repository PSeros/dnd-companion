import {
  type Campaign,
  type CampaignItem,
  type CampaignItemId,
  type CustomItem,
  type Item,
  itemOfCampaignItem,
  type ItemVisibility,
} from '@dnd/domain';
import type { CampaignItemRepository } from '../ports/campaignItemRepository';
import { CampaignItemNotFoundError } from '../errors';

export interface CampaignItemView {
  readonly id: CampaignItemId;
  /** Unter dieser Kennung steht der Gegenstand im Inventar */
  readonly item: Item;
  /** Die Werte, wie sie der Editor bearbeitet */
  readonly data: CustomItem;
  readonly visibility: ItemVisibility;
}

export function campaignItemView(campaignItem: CampaignItem): CampaignItemView {
  return {
    id: campaignItem.id,
    item: itemOfCampaignItem(campaignItem),
    data: campaignItem.item,
    visibility: campaignItem.visibility,
  };
}

/** Ein Gegenstand aus einem anderen Abenteuer gilt hier als nicht vorhanden. */
export async function loadCampaignItem(
  campaignItems: CampaignItemRepository,
  campaign: Campaign,
  id: CampaignItemId,
): Promise<CampaignItem> {
  const item = await campaignItems.findById(id);
  if (item === null || item.campaignId !== campaign.id) {
    throw new CampaignItemNotFoundError(id);
  }
  return item;
}
