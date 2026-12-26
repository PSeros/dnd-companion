'use server';

import { asInviteToken, asUserId } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { serverContainer } from '@/server/compositionRoot';
import { currentUserIsAdmin, requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../shared/attemptAction';
import { type FormState, IDLE_FORM_STATE } from '../shared/formState';
import { parseInviteLimits } from '../shared/invites/inviteLimits';

/** Das Benutzermenü fragt erst beim Öffnen, ob es die Verwaltung anbietet, statt bei jedem Seitenaufbau. */
export async function isInstanceAdminAction(): Promise<boolean> {
  return currentUserIsAdmin();
}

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
  return settle(outcome, '/admin');
}

export async function revokeRegistrationInviteAction(token: string, _previous: FormState): Promise<FormState> {
  const user = await requireUser();
  const outcome = await attemptAction(() =>
    serverContainer().useCases.revokeRegistrationInvite.execute({ actorId: user.id, token: asInviteToken(token) }),
  );
  return settle(outcome, '/admin');
}

export async function createPasswordResetLinkAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const userId = formData.get('userId');
  if (typeof userId !== 'string' || userId === '') {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createPasswordResetLink.execute({ actorId: user.id, userId: asUserId(userId) }),
  );
  return settle(outcome, '/admin/accounts');
}

function settle(outcome: ActionOutcome<unknown>, path: string): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(path);
  return IDLE_FORM_STATE;
}
