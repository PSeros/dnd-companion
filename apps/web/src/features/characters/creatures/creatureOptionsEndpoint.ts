import 'server-only';
import { EDITIONS } from '@dnd/domain';
import { getTranslations } from 'next-intl/server';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';
import { creatureTile } from '../wildShape/wildShapePresenter';

/** Das Bestiarium ändert sich nur mit der App; beim nächsten Öffnen steht die Liste sofort da. */
const FIVE_MINUTES_PRIVATE = 'private, max-age=300';

/** Alle Wesen einer Regelversion als Zeilen für die Auswahl der Gefährten */
export async function getCreatureOptions(request: Request): Promise<Response> {
  if ((await currentUser()) === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const edition = z.enum(EDITIONS).safeParse(new URL(request.url).searchParams.get('edition'));
  if (!edition.success) {
    return Response.json({ error: 'invalid edition' }, { status: 400 });
  }
  const [t, creatures] = await Promise.all([
    getTranslations(),
    serverContainer().useCases.searchMonsters.execute({ filter: { edition: edition.data } }),
  ]);
  return Response.json(
    creatures.map((creature) => creatureTile(creature, t)),
    { headers: { 'Cache-Control': FIVE_MINUTES_PRIVATE } },
  );
}
