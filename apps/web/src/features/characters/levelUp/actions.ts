'use server';

import { HIT_DICE, type HitDie } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { attemptAction, invalidInputState } from '../../shared/attemptAction';
import type { FormState } from '../../shared/formState';
import { parseCharacterId } from '../characterIdParam';
import { parseLevelUpInput } from './levelUpSchema';

/** Die Seite schickt alle Entscheidungen auf einmal; danach geht es zurück zum Bogen. */
export async function levelUpAction(id: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const characterId = parseCharacterId(id);
  const parsed = parseLevelUpInput(input);
  if (characterId === null || parsed === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.levelUpCharacter.execute({ actorId: user.id, characterId, ...parsed }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/', 'layout');
  redirect(`/characters/${characterId}`);
}

/** Der Würfel fällt auf dem Server (Port `RandomSource`), damit er in Tests vorhersagbar ist. */
export async function rollHitPointsAction(die: number): Promise<number | null> {
  await requireUser();
  const known = HIT_DICE.find((candidate): candidate is HitDie => candidate === die);
  return known === undefined ? null : serverContainer().useCases.rollHitPoints.execute({ die: known });
}
