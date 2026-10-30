'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { attemptAction, invalidInputState } from '../../shared/attemptAction';
import type { FormState } from '../../shared/formState';
import { adjustmentNameSchema } from '../characterInputSchema';
import { parseCharacterId } from '../characterIdParam';
import { ADJUSTMENT_TARGETS, adjustmentChangeOf } from './adjustmentTargets';

const MAX_VALUE = 30;

const addSchema = z.object({
  name: adjustmentNameSchema,
  target: z.enum(ADJUSTMENT_TARGETS),
  value: z.coerce
    .number()
    .int()
    .min(-MAX_VALUE)
    .max(MAX_VALUE)
    .refine((value) => value !== 0),
});

/** Name, Ziel und Wert kommen aus dem Formular; daraus wird die Änderung am Bogen. */
export async function addAdjustmentAction(id: string, _previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const characterId = parseCharacterId(id);
  const parsed = addSchema.safeParse(Object.fromEntries(formData));
  if (characterId === null || !parsed.success) {
    return invalidInputState();
  }
  const { name, target, value } = parsed.data;
  const outcome = await attemptAction(() =>
    serverContainer().useCases.changeAdjustments.execute({
      actorId: user.id,
      characterId,
      change: { kind: 'add', name, change: adjustmentChangeOf(target, value) },
    }),
  );
  return afterChange(outcome.ok ? null : outcome.state);
}

export async function removeAdjustmentAction(id: string, adjustmentId: string): Promise<FormState> {
  const user = await requireUser();
  const characterId = parseCharacterId(id);
  if (characterId === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.changeAdjustments.execute({
      actorId: user.id,
      characterId,
      change: { kind: 'remove', id: adjustmentId },
    }),
  );
  return afterChange(outcome.ok ? null : outcome.state);
}

function afterChange(error: FormState | null): FormState {
  if (error !== null) {
    return error;
  }
  revalidatePath('/characters', 'layout');
  return { status: 'success', message: '' };
}
