'use server';

import type { CharacterId } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../../shared/attemptAction';
import type { FormState } from '../../shared/formState';
import { parseCharacterId } from '../characterIdParam';
import { parseSpellChange } from './spellChangeSchema';
import { parseStateChange } from './stateChangeSchema';
import { parseWildShapeChange } from '../wildShape/wildShapeChangeSchema';

/** Plätze und Ressourcen abhaken, Zauber wirken, Konzentration beenden; der Bogen lädt danach neu. */
export async function changeStateAction(characterId: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const id = parseCharacterId(characterId);
  const change = parseStateChange(input);
  if (id === null || change === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.changeCharacterState.execute({ actorId: user.id, characterId: id, change }),
  );
  return afterChange(id, outcome);
}

/** Zauber lernen, vergessen und vorbereiten */
export async function changeSpellsAction(characterId: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const id = parseCharacterId(characterId);
  const change = parseSpellChange(input);
  if (id === null || change === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.changeSpells.execute({ actorId: user.id, characterId: id, change }),
  );
  return afterChange(id, outcome);
}

/** Gestalten merken, verwandeln und zurückverwandeln */
export async function changeWildShapeAction(characterId: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const id = parseCharacterId(characterId);
  const change = parseWildShapeChange(input);
  if (id === null || change === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.changeWildShape.execute({ actorId: user.id, characterId: id, change }),
  );
  return afterChange(id, outcome);
}

function afterChange(id: CharacterId, outcome: ActionOutcome<void>): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/characters/${id}`);
  return { status: 'idle' };
}
