import 'server-only';
import { CampaignNotFoundError, CharacterNotFoundError } from '@dnd/application';
import { getTranslations } from 'next-intl/server';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';
import { parseCharacterId } from '../characterIdParam';
import { comradeTargets } from './spellsPresenter';

/** Die anderen Helden des Abenteuers als Ziele, mit den TP, die der Besitzer sehen darf */
export async function getComradeTargets(params: { readonly id: string }): Promise<Response> {
  const user = await currentUser();
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const characterId = parseCharacterId(params.id);
  if (characterId === null) {
    return notFound();
  }
  try {
    const [t, comrades] = await Promise.all([
      getTranslations(),
      serverContainer().useCases.getComrades.execute({ actorId: user.id, characterId }),
    ]);
    return Response.json(
      comrades.flatMap((comrade) => comradeTargets(comrade, t)),
      { headers: { 'Cache-Control': 'private, no-store' } },
    );
  } catch (error) {
    if (error instanceof CharacterNotFoundError || error instanceof CampaignNotFoundError) {
      return notFound();
    }
    throw error;
  }
}

function notFound(): Response {
  return Response.json({ error: 'not found' }, { status: 404 });
}
