import 'server-only';
import { CampaignNotFoundError, type CampaignOverview } from '@dnd/application';
import { asCampaignId } from '@dnd/domain';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

/** Lädt die Übersicht für Layout und Seite gemeinsam (einmal pro Request); Fremde sehen eine 404. */
export const loadCampaignOverview = cache(async (rawCampaignId: string): Promise<CampaignOverview> => {
  const user = await requireUser();
  const campaignId = z.uuid().safeParse(rawCampaignId);
  if (!campaignId.success) {
    notFound();
  }
  try {
    return await serverContainer().useCases.getCampaignOverview.execute({
      actorId: user.id,
      campaignId: asCampaignId(campaignId.data),
    });
  } catch (error) {
    if (error instanceof CampaignNotFoundError) {
      notFound();
    }
    throw error;
  }
});
