import 'server-only';
import { CampaignNotFoundError, type CampaignHeroes } from '@dnd/application';
import { asCampaignId } from '@dnd/domain';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { loadLiveCursor } from '@/features/combat/live/loadLiveCursor';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

/** Fremde sehen eine 404, wie bei der Übersicht. */
export async function loadCampaignHeroes(rawCampaignId: string): Promise<CampaignHeroes> {
  const user = await requireUser();
  const campaignId = z.uuid().safeParse(rawCampaignId);
  if (!campaignId.success) {
    notFound();
  }
  await loadLiveCursor();
  try {
    return await serverContainer().useCases.getCampaignHeroes.execute({
      actorId: user.id,
      campaignId: asCampaignId(campaignId.data),
    });
  } catch (error) {
    if (error instanceof CampaignNotFoundError) {
      notFound();
    }
    throw error;
  }
}
