import 'server-only';
import { CampaignNotFoundError, WikiPageNotFoundError } from '@dnd/application';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';
import { parseCampaignId, parseWikiPageId } from './wikiParams';

/** Links tragen die Bildversion (`?v=`); ändert sich das Bild, ändert sich der Link – so darf der Browser lange cachen. */
const IMMUTABLE_PRIVATE = 'private, max-age=31536000, immutable';

export async function getWikiPageImage(params: {
  readonly campaignId: string;
  readonly pageId: string;
}): Promise<Response> {
  const user = await currentUser();
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const campaignId = parseCampaignId(params.campaignId);
  const id = parseWikiPageId(params.pageId);
  if (campaignId === null || id === null) {
    return notFound();
  }
  try {
    const image = await serverContainer().useCases.getWikiPageImage.execute({ actorId: user.id, campaignId, id });
    return new Response(Buffer.from(image.bytes), {
      headers: { 'Content-Type': image.contentType, 'Cache-Control': IMMUTABLE_PRIVATE },
    });
  } catch (error) {
    if (error instanceof WikiPageNotFoundError || error instanceof CampaignNotFoundError) {
      return notFound();
    }
    throw error;
  }
}

function notFound(): Response {
  return Response.json({ error: 'not found' }, { status: 404 });
}
