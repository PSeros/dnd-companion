import 'server-only';
import { getTranslations } from 'next-intl/server';
import { serverContainer } from '@/server/compositionRoot';
import { forEdition } from '../editionRequest';
import { creatureTile } from '../wildShape/wildShapePresenter';

/** Das Bestiarium ändert sich nur mit der App; beim nächsten Öffnen steht die Liste sofort da. */
const FIVE_MINUTES_PRIVATE = 'private, max-age=300';

/** Alle Wesen einer Regelversion als Zeilen für die Auswahl der Gefährten */
export async function getCreatureOptions(request: Request): Promise<Response> {
  return forEdition(request, async ({ edition }) => {
    const [t, creatures] = await Promise.all([
      getTranslations(),
      serverContainer().useCases.searchMonsters.execute({ filter: { edition } }),
    ]);
    return Response.json(
      creatures.map((creature) => creatureTile(creature, t)),
      { headers: { 'Cache-Control': FIVE_MINUTES_PRIVATE } },
    );
  });
}
