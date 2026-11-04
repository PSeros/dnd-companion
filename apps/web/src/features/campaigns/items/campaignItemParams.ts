import { asCampaignId, asCampaignItemId, type CampaignId, type CampaignItemId } from '@dnd/domain';
import { z } from 'zod';

/** Kennungen aus der URL und aus Aktionen sind ungeprüfte Eingaben. */
export function parseCampaignId(id: string): CampaignId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asCampaignId(parsed.data) : null;
}

export function parseCampaignItemId(id: string): CampaignItemId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asCampaignItemId(parsed.data) : null;
}

export function campaignItemsHref(campaignId: string): string {
  return `/campaigns/${campaignId}/items`;
}

export function campaignItemHref(campaignId: string, itemId: string): string {
  return `${campaignItemsHref(campaignId)}/${itemId}`;
}
