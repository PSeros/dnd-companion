import 'server-only';
import { type Edition, EDITIONS, type UserId } from '@dnd/domain';
import { z } from 'zod';
import { currentUser } from '@/server/session';

/** Prüft Anmeldung und „?edition=“ der Endpunkte, aus denen die Dialoge des Bogens ihre Auswahl laden. */
export async function forEdition(
  request: Request,
  respond: (input: { readonly viewerId: UserId; readonly edition: Edition }) => Promise<Response>,
): Promise<Response> {
  const user = await currentUser();
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const edition = z.enum(EDITIONS).safeParse(new URL(request.url).searchParams.get('edition'));
  return edition.success
    ? respond({ viewerId: user.id, edition: edition.data })
    : Response.json({ error: 'invalid edition' }, { status: 400 });
}
