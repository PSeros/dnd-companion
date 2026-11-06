'use server';

import { asInviteToken } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../shared/attemptAction';
import { type FormState, IDLE_FORM_STATE } from '../shared/formState';
import { parseInviteLimits } from '../shared/invites/inviteLimits';

/** Ob der Akteur Admin ist, prüfen die Use Cases. */
export async function createRegistrationInviteAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const limits = parseInviteLimits(formData);
  if (limits === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createRegistrationInvite.execute({ actorId: user.id, ...limits }),
  );
  return settle(outcome);
}

export async function revokeRegistrationInviteAction(token: string, _previous: FormState): Promise<FormState> {
  const user = await requireUser();
  const outcome = await attemptAction(() =>
    serverContainer().useCases.revokeRegistrationInvite.execute({ actorId: user.id, token: asInviteToken(token) }),
  );
  return settle(outcome);
}

function settle(outcome: ActionOutcome<unknown>): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath('/admin');
  return IDLE_FORM_STATE;
}
