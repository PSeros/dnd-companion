'use server';

import { type AbilityScoreRoll, asCampaignId, asCharacterId, CHARACTER_NOTE_FIELDS } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../shared/attemptAction';
import type { FormState } from '../shared/formState';
import { getTranslations } from 'next-intl/server';
import { parseCharacterInput } from './characterInputSchema';
import { parseCharacterId } from './characterIdParam';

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

/** Der Wizard im Bearbeiten-Modus schickt Name und Aufbau; die Regelversion bleibt die des Charakters. */
export async function updateCharacterAction(id: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const characterId = parseCharacterId(id);
  const parsed = parseCharacterInput(input);
  if (characterId === null || parsed === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateCharacter.execute({
      actorId: user.id,
      characterId,
      name: parsed.name,
      build: parsed.build,
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/', 'layout');
  redirect(`/characters/${characterId}`);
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

export async function updateProfileAction(id: string, _previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const characterId = parseCharacterId(id);
  if (characterId === null) {
    return invalidInputState();
  }
  const profile = String(formData.get('profile') ?? '');
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateCharacterProfile.execute({ actorId: user.id, characterId, profile }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/', 'layout');
  return { status: 'success', message: (await getTranslations('characters.sheet.profile'))('saved') };
}

/** Aus dem Bogen (Abenteuer gewählt) wie aus den Helden (Charakter gewählt): beides kommt als Formularfeld. */
export async function assignCharacterAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = z
    .object({ characterId: z.uuid(), campaignId: z.uuid() })
    .safeParse({ characterId: formData.get('characterId'), campaignId: formData.get('campaignId') });
  if (!parsed.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.assignCharacterToCampaign.execute({
      actorId: user.id,
      characterId: asCharacterId(parsed.data.characterId),
      campaignId: asCampaignId(parsed.data.campaignId),
    }),
  );
  return afterCampaignChange(outcome);
}

export async function unassignCharacterAction(id: string, _previous: FormState): Promise<FormState> {
  const user = await requireUser();
  const characterId = parseCharacterId(id);
  if (characterId === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.unassignCharacter.execute({ actorId: user.id, characterId }),
  );
  return afterCampaignChange(outcome);
}

async function afterSheetChange(outcome: ActionOutcome<void>): Promise<FormState> {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/characters', 'layout');
  return { status: 'idle' };
}

/** Bogen und Heldenseite des Abenteuers zeigen die Zuweisung beide. */
function afterCampaignChange(outcome: ActionOutcome<void>): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/', 'layout');
  return { status: 'idle' };
}
