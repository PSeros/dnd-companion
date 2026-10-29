'use server';

import { type AbilityScoreRoll, asCharacterId, CHARACTER_NOTE_FIELDS, type CharacterId } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../shared/attemptAction';
import type { FormState } from '../shared/formState';
import { getTranslations } from 'next-intl/server';
import { parseCharacterInput } from './characterInputSchema';

/** Der Wizard schickt seinen ganzen Stand als Objekt; bei Erfolg geht es zum neuen Charakter. */
export async function createCharacterAction(input: unknown): Promise<FormState> {
  const user = await requireUser();
  const parsed = parseCharacterInput(input);
  if (parsed === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createCharacter.execute({ actorId: user.id, ...parsed }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/characters');
  redirect(`/characters/${outcome.value.characterId}`);
}

/** Die Würfel fallen auf dem Server (Port `RandomSource`), damit sie in Tests vorhersagbar sind. */
export async function rollAbilityScoresAction(): Promise<readonly AbilityScoreRoll[]> {
  await requireUser();
  return serverContainer().useCases.rollAbilityScores.execute();
}

export async function deleteCharacterAction(id: string, _previous: FormState): Promise<FormState> {
  const user = await requireUser();
  const parsedId = z.uuid().safeParse(id);
  if (!parsedId.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.deleteCharacter.execute({ actorId: user.id, characterId: asCharacterId(parsedId.data) }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/characters');
  redirect('/characters');
}

/** Das Bild kommt als Datei aus dem Formular; Prüfen und Verkleinern übernimmt der Use Case. */
export async function setPortraitAction(id: string, _previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const characterId = parseCharacterId(id);
  const file = formData.get('portrait');
  if (characterId === null || !(file instanceof File)) {
    return invalidInputState();
  }
  const image = { bytes: new Uint8Array(await file.arrayBuffer()), contentType: file.type };
  const outcome = await attemptAction(() =>
    serverContainer().useCases.setCharacterPortrait.execute({ actorId: user.id, characterId, image }),
  );
  return afterSheetChange(outcome);
}

export async function removePortraitAction(id: string, _previous: FormState): Promise<FormState> {
  const user = await requireUser();
  const characterId = parseCharacterId(id);
  if (characterId === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.removeCharacterPortrait.execute({ actorId: user.id, characterId }),
  );
  return afterSheetChange(outcome);
}

export async function updateNotesAction(id: string, _previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const characterId = parseCharacterId(id);
  if (characterId === null) {
    return invalidInputState();
  }
  const notes = Object.fromEntries(CHARACTER_NOTE_FIELDS.map((field) => [field, String(formData.get(field) ?? '')]));
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateCharacterNotes.execute({ actorId: user.id, characterId, notes }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/characters/${characterId}`);
  return { status: 'success', message: (await getTranslations('characters.sheet'))('notesSaved') };
}

function parseCharacterId(id: string): CharacterId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asCharacterId(parsed.data) : null;
}

async function afterSheetChange(outcome: ActionOutcome<void>): Promise<FormState> {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/characters', 'layout');
  return { status: 'idle' };
}
