import 'server-only';
import {
  CampaignNotFoundError,
  PlaySessionNotFoundError,
  type PlaySessionSummary,
  type PlaySessionView,
} from '@dnd/application';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { loadLiveCursor } from '@/features/combat/live/loadLiveCursor';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { parseCampaignId } from '../wiki/wikiParams';
import { parsePlaySessionId } from './sessionParams';

/** Layout und Seite brauchen dieselbe Liste; einmal pro Request genügt. */
export const loadPlaySessions = cache(async (rawCampaignId: string): Promise<readonly PlaySessionSummary[]> => {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  await loadLiveCursor();
  return orNotFound(() => serverContainer().useCases.listPlaySessions.execute({ actorId: user.id, campaignId }));
});

export async function loadPlaySession(rawCampaignId: string, rawSessionId: string): Promise<PlaySessionView> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  const id = parsePlaySessionId(rawSessionId) ?? notFound();
  await loadLiveCursor();
  return orNotFound(() => serverContainer().useCases.getPlaySession.execute({ actorId: user.id, campaignId, id }));
}

async function orNotFound<T>(work: () => Promise<T>): Promise<T> {
  try {
    return await work();
  } catch (error) {
    if (error instanceof CampaignNotFoundError || error instanceof PlaySessionNotFoundError) {
      notFound();
    }
    throw error;
  }
}
