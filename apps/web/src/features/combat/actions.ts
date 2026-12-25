'use server';

import type { FoeOption } from '@dnd/application';
import { asCampaignId, asEncounterId, type CampaignId, type EncounterId } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { parseCharacterId } from '../characters/characterIdParam';
import { type ActionOutcome, attemptAction, invalidInputState } from '../shared/attemptAction';
import { type FormState, IDLE_FORM_STATE } from '../shared/formState';
import { parseEncounterChange, parseInitiativeValue } from './encounterChangeSchema';
import {
  checkedEntries,
  hasProblem,
  type ImportCheck,
  importedFoesOf,
  readEncounterFile,
} from './import/encounterFile';
import { MAX_FILE_LENGTH } from './import/fileLimits';

function parseCampaignId(id: string): CampaignId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asCampaignId(parsed.data) : null;
}

/** Die Leiste steht im Root-Layout und ist überall zu sehen, deshalb wird das ganze Layout neu geladen. */
function afterChange(outcome: ActionOutcome<void>): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/', 'layout');
  return IDLE_FORM_STATE;
}

function parseEncounterId(id: string): EncounterId | null {
  const parsed = z.uuid().safeParse(id);
  return parsed.success ? asEncounterId(parsed.data) : null;
}

/** Legt einen gespeicherten Kampf an und öffnet ihn zum Bearbeiten; den Namen kann man auch dort noch vergeben. */
export async function createEncounterAction(campaignId: string, name: string): Promise<FormState> {
  const user = await requireUser();
  const id = parseCampaignId(campaignId);
  if (id === null) {
    return invalidInputState();
  }
  const t = await getTranslations('combat.saved');
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createEncounter.execute({
      actorId: user.id,
      campaignId: id,
      name: name.trim() === '' ? t('defaultName') : name,
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  redirect(`/campaigns/${id}/combat/${outcome.value}`);
}

/** Holt den Kampf auf den Tisch: Die Mitspieler bekommen die Abfrage, die Spielleitung die Kampfseite. */
export async function recallEncounterAction(campaignId: string, encounterId: string): Promise<FormState> {
  const user = await requireUser();
  const id = parseCampaignId(campaignId);
  const savedId = parseEncounterId(encounterId);
  if (id === null || savedId === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.recallEncounter.execute({ actorId: user.id, campaignId: id, encounterId: savedId }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/', 'layout');
  redirect(`/campaigns/${id}/combat`);
}

export async function deleteEncounterAction(campaignId: string, encounterId: string): Promise<FormState> {
  const user = await requireUser();
  const id = parseCampaignId(campaignId);
  const savedId = parseEncounterId(encounterId);
  if (id === null || savedId === null) {
    return invalidInputState();
  }
  return afterChange(
    await attemptAction(() =>
      serverContainer().useCases.deleteEncounter.execute({ actorId: user.id, campaignId: id, encounterId: savedId }),
    ),
  );
}

export async function changeEncounterAction(
  target: { readonly campaignId: string; readonly encounterId: string },
  input: unknown,
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const encounterId = parseEncounterId(target.encounterId);
  const change = parseEncounterChange(input);
  if (campaignId === null || encounterId === null || change === null) {
    return invalidInputState();
  }
  return afterChange(
    await attemptAction(() =>
      serverContainer().useCases.changeEncounter.execute({ actorId: user.id, campaignId, encounterId, change }),
    ),
  );
}

export async function endEncounterAction(campaignId: string): Promise<FormState> {
  const user = await requireUser();
  const id = parseCampaignId(campaignId);
  if (id === null) {
    return invalidInputState();
  }
  return afterChange(
    await attemptAction(() => serverContainer().useCases.endEncounter.execute({ actorId: user.id, campaignId: id })),
  );
}

export async function enterInitiativeAction(characterId: string, value: unknown): Promise<FormState> {
  const user = await requireUser();
  const id = parseCharacterId(characterId);
  const initiative = parseInitiativeValue(value);
  if (id === null || initiative === null) {
    return invalidInputState();
  }
  return afterChange(
    await attemptAction(() =>
      serverContainer().useCases.enterInitiative.execute({ actorId: user.id, characterId: id, initiative }),
    ),
  );
}

export async function searchFoesAction(campaignId: string, query: string): Promise<readonly FoeOption[]> {
  const user = await requireUser();
  const id = parseCampaignId(campaignId);
  if (id === null) {
    return [];
  }
  return serverContainer().useCases.searchFoes.execute({ actorId: user.id, campaignId: id, query: query.slice(0, 80) });
}

/** Die Vorschau im Import-Dialog: was die Datei beschreibt und was davon im Bestiarium steht */
export async function checkEncounterImportAction(campaignId: string, text: string): Promise<ImportCheck> {
  const user = await requireUser();
  const id = parseCampaignId(campaignId);
  const read = readEncounterFile(text.slice(0, MAX_FILE_LENGTH));
  if (!read.ok) {
    return read;
  }
  if (id === null) {
    return { ok: true, name: read.name, entries: [] };
  }
  const resolved = await serverContainer().useCases.previewEncounterImport.execute({
    actorId: user.id,
    campaignId: id,
    foes: importedFoesOf(read.entries),
  });
  return { ok: true, name: read.name, entries: checkedEntries(read.entries, resolved) };
}

/** Holt die Gegner einer Kampf-Datei in einen bestehenden Kampf; der Name in der Datei spielt dabei keine Rolle. */
export async function importFoesAction(
  target: { readonly campaignId: string; readonly encounterId: string },
  text: string,
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const encounterId = parseEncounterId(target.encounterId);
  const read = readEncounterFile(text.slice(0, MAX_FILE_LENGTH));
  if (campaignId === null || encounterId === null || !read.ok || hasProblem(read.entries)) {
    return invalidInputState();
  }
  const change = { kind: 'importFoes', foes: importedFoesOf(read.entries) } as const;
  return afterChange(
    await attemptAction(() =>
      serverContainer().useCases.changeEncounter.execute({ actorId: user.id, campaignId, encounterId, change }),
    ),
  );
}

/** Legt den Kampf aus der Datei an und öffnet ihn zum Bearbeiten, wie „Neuer Kampf“. */
export async function importEncounterAction(campaignId: string, text: string, name: string): Promise<FormState> {
  const user = await requireUser();
  const id = parseCampaignId(campaignId);
  const read = readEncounterFile(text.slice(0, MAX_FILE_LENGTH));
  if (id === null || !read.ok || hasProblem(read.entries)) {
    return invalidInputState();
  }
  const t = await getTranslations('combat.saved');
  const outcome = await attemptAction(() =>
    serverContainer().useCases.importEncounter.execute({
      actorId: user.id,
      campaignId: id,
      name: name.trim() || read.name || t('defaultName'),
      foes: importedFoesOf(read.entries),
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  redirect(`/campaigns/${id}/combat/${outcome.value}`);
}
