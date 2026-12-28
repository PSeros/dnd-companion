'use server';

import { CompendiumEntryNotFoundError } from '@dnd/application';
import { asHomebrewId, EDITIONS, type Monster } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { attemptAction, invalidInputState } from '../../shared/attemptAction';
import type { FormState } from '../../shared/formState';
import { homebrewCreatureSchema } from './creatureSchema';

const templateSchema = z.object({ slug: z.string().min(1).max(200), edition: z.enum(EDITIONS) });

/** Der volle Wertekasten einer Vorlage – Listen kommen ohne ihn. */
export async function creatureTemplateAction(template: {
  readonly slug: string;
  readonly edition: string;
}): Promise<Monster | null> {
  const user = await requireUser();
  const parsed = templateSchema.safeParse(template);
  if (!parsed.success) {
    return null;
  }
  try {
    const { getMonster } = serverContainer().useCases;
    const { entry } = await getMonster.execute({ ...parsed.data, scope: { viewerId: user.id } });
    return entry.edition === parsed.data.edition ? entry : null;
  } catch (error) {
    if (error instanceof CompendiumEntryNotFoundError) {
      return null;
    }
    throw error;
  }
}

/** Danach zur Seite des Eintrags, wo er sich teilen lässt */
export async function createHomebrewCreatureAction(edition: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const parsedEdition = z.enum(EDITIONS).safeParse(edition);
  const creature = homebrewCreatureSchema.safeParse(input);
  if (!parsedEdition.success || !creature.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createHomebrew.execute({
      actorId: user.id,
      edition: parsedEdition.data,
      content: { kind: 'creature', creature: creature.data },
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/homebrew');
  redirect(`/homebrew/${outcome.value.id}`);
}

export async function updateHomebrewCreatureAction(id: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const parsedId = z.uuid().safeParse(id);
  const creature = homebrewCreatureSchema.safeParse(input);
  if (!parsedId.success || !creature.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateHomebrew.execute({
      actorId: user.id,
      id: asHomebrewId(parsedId.data),
      content: { kind: 'creature', creature: creature.data },
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/homebrew', 'layout');
  return { status: 'success', message: (await getTranslations('homebrew'))('saved') };
}
