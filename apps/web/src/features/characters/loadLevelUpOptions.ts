import 'server-only';
import { CharacterNotFoundError, type LevelUpOptions } from '@dnd/application';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { parseCharacterId } from './characterIdParam';

/** Charakter und Auswahl für Aufstieg und Bearbeiten (einmal pro Request); fremde Charaktere ergeben eine 404. */
export const loadLevelUpOptions = cache(async (rawCharacterId: string): Promise<LevelUpOptions> => {
  const user = await requireUser();
  const characterId = parseCharacterId(rawCharacterId);
  if (characterId === null) {
    notFound();
  }
  try {
    return await serverContainer().useCases.getLevelUpOptions.execute({ actorId: user.id, characterId });
  } catch (error) {
    if (error instanceof CharacterNotFoundError) {
      notFound();
    }
    throw error;
  }
});
