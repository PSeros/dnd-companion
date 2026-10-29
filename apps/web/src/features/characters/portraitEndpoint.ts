import 'server-only';
import { CharacterNotFoundError } from '@dnd/application';
import { asCharacterId } from '@dnd/domain';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { currentUser } from '@/server/session';

/** Links tragen die Bildversion (`?v=`); ändert sich das Bild, ändert sich der Link – so darf der Browser lange cachen. */
const IMMUTABLE_PRIVATE = 'private, max-age=31536000, immutable';

export async function getPortrait(params: { readonly id: string }): Promise<Response> {
  const user = await currentUser();
  if (user === null) {
    return Response.json({ error: 'unauthorized' }, { status: 401 });
  }
  const characterId = z.uuid().safeParse(params.id);
  if (!characterId.success) {
    return notFound();
  }
  try {
    const image = await serverContainer().useCases.getCharacterPortrait.execute({
      actorId: user.id,
      characterId: asCharacterId(characterId.data),
    });
    return new Response(Buffer.from(image.bytes), {
      headers: { 'Content-Type': image.contentType, 'Cache-Control': IMMUTABLE_PRIVATE },
    });
  } catch (error) {
    if (error instanceof CharacterNotFoundError) {
      return notFound();
    }
    throw error;
  }
}

function notFound(): Response {
  return Response.json({ error: 'not found' }, { status: 404 });
}
