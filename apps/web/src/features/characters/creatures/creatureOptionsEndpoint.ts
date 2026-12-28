import 'server-only';
import { getTranslations } from 'next-intl/server';
import { serverContainer } from '@/server/compositionRoot';
import { forEdition } from '../editionRequest';
import { creatureTile } from '../wildShape/wildShapePresenter';

/** Alle Wesen einer Regelversion samt eigenem und geteiltem Homebrew als Zeilen für die Auswahl der Gefährten */
export async function getCreatureOptions(request: Request): Promise<Response> {
  return forEdition(request, async ({ viewerId, edition }) => {
    const [t, creatures] = await Promise.all([
      getTranslations(),
      serverContainer().useCases.searchMonsters.execute({ scope: { viewerId }, filter: { edition } }),
    ]);
    return Response.json(
      creatures.map((creature) => creatureTile(creature, t)),
      { headers: { 'Cache-Control': 'private, no-store' } },
    );
  });
}
