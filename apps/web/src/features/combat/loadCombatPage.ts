import 'server-only';
import { asCampaignId, type CampaignId, type UserId } from '@dnd/domain';
import type { Route } from 'next';
import { redirect } from 'next/navigation';
import { requireUser } from '@/server/session';
import { loadCampaignOverview } from '../campaigns/loadCampaignOverview';

/** Kämpfe leitet nur die Spielleitung; Mitspieler landen in der Übersicht und haben die Leiste. */
export async function requireGameMaster(rawCampaignId: string): Promise<{
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
}> {
  const [user, campaign] = await Promise.all([requireUser(), loadCampaignOverview(rawCampaignId)]);
  if (campaign.viewerRole !== 'gm') {
    redirect(`/campaigns/${campaign.id}` as Route);
  }
  return { actorId: user.id, campaignId: asCampaignId(campaign.id) };
}
