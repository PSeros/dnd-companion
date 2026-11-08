'use server';

import { revalidatePath } from 'next/cache';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { attemptAction, invalidInputState } from '../../shared/attemptAction';
import type { FormState } from '../../shared/formState';
import { parseCharacterId } from '../characterIdParam';
import { parseCompanionChange } from './companionChangeSchema';

/** Favoriten setzen, Wesen rufen und wegschicken, ihre TP ändern; der Bogen lädt danach neu. */
export async function changeCompanionsAction(characterId: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const id = parseCharacterId(characterId);
  const change = parseCompanionChange(input);
  if (id === null || change === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.changeCompanions.execute({ actorId: user.id, characterId: id, change }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/characters/${id}`);
  return { status: 'idle' };
}
