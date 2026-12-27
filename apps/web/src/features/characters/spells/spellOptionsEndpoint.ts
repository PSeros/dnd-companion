import 'server-only';
import { serverContainer } from '@/server/compositionRoot';
import { forEdition } from '../editionRequest';
import { spellOptionsOf } from './spellOptions';

/** Die Zauber einer Regelversion samt eigenem und geteiltem Homebrew, für den Dialog „Zauber vorbereiten“ */
export async function getSpellOptions(request: Request): Promise<Response> {
  return forEdition(request, async ({ viewerId, edition }) => {
    const spells = await serverContainer().useCases.searchSpells.execute({
      scope: { viewerId },
      filter: { edition },
    });
    return Response.json(spellOptionsOf(spells, edition), { headers: { 'Cache-Control': 'private, no-store' } });
  });
}
