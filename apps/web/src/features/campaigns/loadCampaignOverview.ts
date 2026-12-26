import 'server-only';
import { CampaignNotFoundError, type CampaignNavigation, type CampaignOverview } from '@dnd/application';
import type { CampaignId, UserId } from '@dnd/domain';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { parseCampaignId } from '../wiki/wikiParams';

/** Lädt die Übersicht für Layout und Seite gemeinsam (einmal pro Request); Fremde sehen eine 404. */
export const loadCampaignOverview = cache((rawCampaignId: string): Promise<CampaignOverview> =>
  asMember(rawCampaignId, (input) => serverContainer().useCases.getCampaignOverview.execute(input)),
);

/** Die Seitenleiste; das Layout lädt sie gleichzeitig mit der Übersicht. */
export function loadCampaignNavigation(rawCampaignId: string): Promise<CampaignNavigation> {
  return asMember(rawCampaignId, (input) => serverContainer().useCases.getCampaignNavigation.execute(input));
}

async function asMember<T>(
  rawCampaignId: string,
  query: (input: { readonly actorId: UserId; readonly campaignId: CampaignId }) => Promise<T>,
): Promise<T> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  try {
    return await query({ actorId: user.id, campaignId });
  } catch (error) {
    if (error instanceof CampaignNotFoundError) {
      notFound();
    }
    throw error;
  }
}
