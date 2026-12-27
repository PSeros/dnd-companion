import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';

export const dynamic = 'force-dynamic';

/** Nur die Leiste, gefiltert wie im Layout: Ein Zugwechsel lädt so nicht bei allen die ganze Seite neu. */
export async function GET(): Promise<Response> {
  const user = await currentUser();
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const status = await serverContainer().useCases.getBattleBar.execute({ actorId: user.id });
  return Response.json(status, { headers: { 'Cache-Control': 'private, no-store' } });
}
