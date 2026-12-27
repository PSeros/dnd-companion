import 'server-only';
import { CharacterNotFoundError, type CharacterView } from '@dnd/application';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { loadLiveCursor } from '@/features/combat/live/loadLiveCursor';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { parseCharacterId } from './characterIdParam';

/** Für Seite und Metadaten gemeinsam (einmal pro Request); fremde oder unbekannte Charaktere ergeben eine 404. */
export const loadCharacterView = cache(async (rawCharacterId: string): Promise<CharacterView> => {
  const user = await requireUser();
  const characterId = parseCharacterId(rawCharacterId);
  if (characterId === null) {
    notFound();
  }
  await loadLiveCursor();
  try {
    return await serverContainer().useCases.getCharacter.execute({ actorId: user.id, characterId });
  } catch (error) {
    if (error instanceof CharacterNotFoundError) {
      notFound();
    }
    throw error;
  }
});
