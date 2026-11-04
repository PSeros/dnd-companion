import 'server-only';
import {
  CampaignItemNotFoundError,
  CampaignNotFoundError,
  type CampaignItemList,
  type CampaignItemView,
} from '@dnd/application';
import { notFound } from 'next/navigation';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { parseCampaignId, parseCampaignItemId } from './campaignItemParams';

/** Fremde sehen eine 404, Mitspieler bei geheimen Gegenständen auch. */
export async function loadCampaignItems(rawCampaignId: string): Promise<CampaignItemList> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  return orNotFound(() => serverContainer().useCases.listCampaignItems.execute({ actorId: user.id, campaignId }));
}

export async function loadCampaignItem(rawCampaignId: string, rawItemId: string): Promise<CampaignItemView> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  const id = parseCampaignItemId(rawItemId) ?? notFound();
  return orNotFound(() => serverContainer().useCases.getCampaignItem.execute({ actorId: user.id, campaignId, id }));
}

async function orNotFound<T>(work: () => Promise<T>): Promise<T> {
  try {
    return await work();
  } catch (error) {
    if (error instanceof CampaignNotFoundError || error instanceof CampaignItemNotFoundError) {
      notFound();
    }
    throw error;
  }
}
