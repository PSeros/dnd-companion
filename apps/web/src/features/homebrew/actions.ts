'use server';

import { asCampaignId, asHomebrewId, EDITIONS } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../shared/attemptAction';
import { type FormState, IDLE_FORM_STATE } from '../shared/formState';
import { customItemSchema } from '../items/customItemSchema';
import { homebrewContentFromForm } from './homebrewFormData';

const shareTargetSchema = z.object({ id: z.uuid(), campaignId: z.uuid() });

export async function createHomebrewAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const edition = z.enum(EDITIONS).safeParse(formData.get('edition'));
  const content = homebrewContentFromForm(formData);
  if (!edition.success || content === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createHomebrew.execute({ actorId: user.id, edition: edition.data, content }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/homebrew');
  redirect(`/homebrew/${outcome.value.id}`);
}

const itemInputSchema = z.object({ item: customItemSchema });

/** Aus dem Gegenstands-Editor; danach zur Seite des Eintrags, wo er sich teilen lässt */
export async function createHomebrewItemAction(edition: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const parsedEdition = z.enum(EDITIONS).safeParse(edition);
  const parsed = itemInputSchema.safeParse(input);
  if (!parsedEdition.success || !parsed.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createHomebrew.execute({
      actorId: user.id,
      edition: parsedEdition.data,
      content: { kind: 'item', item: parsed.data.item },
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/homebrew');
  redirect(`/homebrew/${outcome.value.id}`);
}

export async function updateHomebrewItemAction(id: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const parsedId = z.uuid().safeParse(id);
  const parsed = itemInputSchema.safeParse(input);
  if (!parsedId.success || !parsed.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateHomebrew.execute({
      actorId: user.id,
      id: asHomebrewId(parsedId.data),
      content: { kind: 'item', item: parsed.data.item },
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/homebrew', 'layout');
  return { status: 'success', message: (await getTranslations('homebrew'))('saved') };
}

export async function updateHomebrewAction(id: string, _previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsedId = z.uuid().safeParse(id);
  const content = homebrewContentFromForm(formData);
  if (!parsedId.success || content === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateHomebrew.execute({ actorId: user.id, id: asHomebrewId(parsedId.data), content }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/homebrew', 'layout');
  return { status: 'success', message: (await getTranslations('homebrew'))('saved') };
}

export async function deleteHomebrewAction(id: string, _previous: FormState): Promise<FormState> {
  const user = await requireUser();
  const parsedId = z.uuid().safeParse(id);
  if (!parsedId.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.deleteHomebrew.execute({ actorId: user.id, id: asHomebrewId(parsedId.data) }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/homebrew');
  redirect('/homebrew');
}

export async function shareHomebrewAction(
  target: { readonly id: string; readonly campaignId: string },
  _previous: FormState,
): Promise<FormState> {
  return changeSharing(target, 'shareHomebrew');
}

export async function unshareHomebrewAction(
  target: { readonly id: string; readonly campaignId: string },
  _previous: FormState,
): Promise<FormState> {
  return changeSharing(target, 'unshareHomebrew');
}

async function changeSharing(
  target: { readonly id: string; readonly campaignId: string },
  useCase: 'shareHomebrew' | 'unshareHomebrew',
): Promise<FormState> {
  const user = await requireUser();
  const parsed = shareTargetSchema.safeParse(target);
  if (!parsed.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases[useCase].execute({
      actorId: user.id,
      id: asHomebrewId(parsed.data.id),
      campaignId: asCampaignId(parsed.data.campaignId),
    }),
  );
  return settle(outcome, parsed.data.id);
}

function settle(outcome: ActionOutcome<unknown>, id: string): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/homebrew/${id}`);
  return IDLE_FORM_STATE;
}
