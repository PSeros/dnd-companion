import type { Item } from '../compendium/item';
import { validCustomItem } from '../inventory/customItem';
import { type CustomItem, type Inventory, itemFromCustom } from '../inventory/inventory';
import { asCampaignItemId, type CampaignId, type CampaignItemId, type UserId } from '../shared/ids';
import { assertCampaignPermission, type Campaign, requireRole } from './campaign';
import { hasCampaignPermission } from './campaignRole';
import type { Edition } from './edition';

/** Öffentlich sehen alle Mitglieder; geheim nur die Spielleitung – und wer den Gegenstand bekommen hat. */
export const ITEM_VISIBILITIES = ['public', 'secret'] as const;
export type ItemVisibility = (typeof ITEM_VISIBILITIES)[number];

/** Ein Gegenstand, den die Spielleitung für ihr Abenteuer anlegt */
export interface CampaignItem {
  readonly id: CampaignItemId;
  readonly campaignId: CampaignId;
  readonly edition: Edition;
  readonly item: CustomItem;
  readonly visibility: ItemVisibility;
  readonly updatedAt: Date;
  /** Für optimistisches Locking – wird ausschließlich von Repositories erhöht. */
  readonly version: number;
}

export interface CampaignItemDraft {
  readonly actorId: UserId;
  readonly item: CustomItem;
  readonly visibility: ItemVisibility;
  readonly now: Date;
}

const ID_PREFIX = 'campaign:';

export function createCampaignItem(
  campaign: Campaign,
  draft: CampaignItemDraft & { readonly id: CampaignItemId },
): CampaignItem {
  assertCampaignPermission(campaign, draft.actorId, 'manageItems');
  return {
    id: draft.id,
    campaignId: campaign.id,
    edition: campaign.edition,
    item: validCustomItem(draft.item),
    visibility: draft.visibility,
    updatedAt: draft.now,
    version: 0,
  };
}

export function reviseCampaignItem(campaign: Campaign, item: CampaignItem, draft: CampaignItemDraft): CampaignItem {
  assertCampaignPermission(campaign, draft.actorId, 'manageItems');
  return { ...item, item: validCustomItem(draft.item), visibility: draft.visibility, updatedAt: draft.now };
}

/** Die Spielleitung sieht alles, Mitspieler nur Öffentliches. */
export function isCampaignItemVisibleTo(campaign: Campaign, item: CampaignItem, userId: UserId): boolean {
  return item.visibility === 'public' || hasCampaignPermission(requireRole(campaign, userId), 'manageItems');
}

/** Unter dieser Kennung steht der Gegenstand im Inventar: `campaign:<id>` */
export function campaignItemContentId(id: CampaignItemId): string {
  return `${ID_PREFIX}${id}`;
}

export function campaignItemIdOf(contentId: string): CampaignItemId | null {
  return contentId.startsWith(ID_PREFIX) ? asCampaignItemId(contentId.slice(ID_PREFIX.length)) : null;
}

export function itemOfCampaignItem(campaignItem: CampaignItem): Item {
  return itemFromCustom(campaignItem.item, {
    id: campaignItemContentId(campaignItem.id),
    slug: campaignItem.id,
    edition: campaignItem.edition,
  });
}

/** Gegenstände aus Abenteuern, auf die ein Inventar verweist – auch nach einem Wechsel des Abenteuers */
export function referencedCampaignItemIds(inventory: Inventory): CampaignItemId[] {
  const ids = inventory.entries.flatMap((entry) =>
    entry.item.source === 'compendium' ? (campaignItemIdOf(entry.item.reference.id) ?? []) : [],
  );
  return [...new Set(ids)];
}
