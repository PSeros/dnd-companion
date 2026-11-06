import 'server-only';
import { CampaignNotFoundError, type NoteView } from '@dnd/application';
import { notFound } from 'next/navigation';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { parseCampaignId } from '../wiki/wikiParams';

export async function loadNotes(rawCampaignId: string): Promise<readonly NoteView[]> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId) ?? notFound();
  try {
    return await serverContainer().useCases.listNotes.execute({ actorId: user.id, campaignId });
  } catch (error) {
    if (error instanceof CampaignNotFoundError) {
      notFound();
    }
    throw error;
  }
}
