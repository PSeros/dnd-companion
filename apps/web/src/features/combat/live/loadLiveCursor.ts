import 'server-only';
import { cache } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

/**
 * Der Stand der Ereignisse, einmal pro Request. Lader rufen ihn vor ihren Daten ab: Was währenddessen geschieht, ist
 * dann neuer als der Stand, und die Seite lädt es nach.
 */
export const loadLiveCursor = cache(async (): Promise<number> => {
  const user = await requireUser();
  return serverContainer().useCases.getLiveCursor.execute({ actorId: user.id });
});
