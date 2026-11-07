'use server';

import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { asPasswordResetToken, type InviteToken } from '@dnd/domain';
import { z } from 'zod';
import { MIN_PASSWORD_LENGTH, type AuthResult } from '@/server/authService';
import { serverContainer } from '@/server/compositionRoot';
import { attemptAction } from '../shared/attemptAction';
import type { FormState } from '../shared/formState';
import { registrationInviteToken } from './inviteInRedirect';
import { registrationVerdict } from './registrationVerdict';
import { safeRedirectPath } from './safeRedirectPath';

const registrationSchema = z.object({
  name: z.string().trim().min(1, 'nameRequired').max(50, 'nameTooLong'),
  email: z.email('emailInvalid'),
  password: z.string().min(MIN_PASSWORD_LENGTH, 'passwordTooShort'),
});

const newPasswordSchema = z.string().min(MIN_PASSWORD_LENGTH, 'passwordTooShort');

const credentialsSchema = z.object({
  email: z.email('emailInvalid'),
  password: z.string().min(1, 'passwordTooShort'),
});

export async function registerAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = { name: String(formData.get('name') ?? ''), email: String(formData.get('email') ?? '') };
  const parsed = registrationSchema.safeParse({ ...values, password: formData.get('password') });
  if (!parsed.success) {
    return validationFailure(parsed.error, values);
  }
  const next = formData.get('next');
  const invite = formData.get('invite');
  const verdict = await registrationVerdict({ next, invite });
  if (verdict !== 'allowed') {
    const t = await getTranslations('auth.registration');
    return { status: 'error', message: t(verdict), values };
  }
  const token = registrationInviteToken(invite);
  const claim = await attemptAction(() => claimRegistrationInvite(token));
  if (!claim.ok) {
    return claim.state.status === 'error' ? { ...claim.state, values } : claim.state;
  }
  const result = await serverContainer().auth.register(parsed.data);
  if (!result.ok) {
    await releaseRegistrationInvite(token);
  }
  return finish(result, { values, next });
}

async function claimRegistrationInvite(token: InviteToken | null): Promise<void> {
  if (token !== null) {
    await serverContainer().useCases.claimRegistrationInvite.execute({ token });
  }
}

async function releaseRegistrationInvite(token: InviteToken | null): Promise<void> {
  if (token !== null) {
    await serverContainer().useCases.releaseRegistrationInvite.execute({ token });
  }
}

export async function signInAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const values = { email: String(formData.get('email') ?? '') };
  const parsed = credentialsSchema.safeParse({ ...values, password: formData.get('password') });
  if (!parsed.success) {
    return validationFailure(parsed.error, values);
  }
  const result = await serverContainer().auth.signIn(parsed.data);
  return finish(result, { values, next: formData.get('next') });
}

export async function resetPasswordAction(token: string, _previous: FormState, formData: FormData): Promise<FormState> {
  const parsed = newPasswordSchema.safeParse(formData.get('password'));
  if (!parsed.success) {
    return validationFailure(parsed.error, {});
  }
  const resetToken = asPasswordResetToken(token);
  const { useCases, auth } = serverContainer();
  const claim = await attemptAction(() => useCases.claimPasswordResetLink.execute({ token: resetToken }));
  if (!claim.ok) {
    return claim.state;
  }
  const result = await auth.resetPassword({ userId: claim.value.userId, password: parsed.data });
  if (!result.ok) {
    await useCases.releasePasswordResetLink.execute({ token: resetToken });
  }
  return finish(result, { values: {}, next: null });
}

export async function signOutAction(): Promise<void> {
  await serverContainer().auth.signOut();
  redirect('/');
}

async function finish(
  result: AuthResult,
  context: { values: Readonly<Record<string, string>>; next: FormDataEntryValue | null },
): Promise<FormState> {
  if (!result.ok) {
    const t = await getTranslations('auth.failures');
    return { status: 'error', message: t(result.failure, { min: MIN_PASSWORD_LENGTH }), values: context.values };
  }
  redirect(safeRedirectPath(context.next));
}

async function validationFailure(error: z.ZodError, values: Readonly<Record<string, string>>): Promise<FormState> {
  const t = await getTranslations('auth.validation');
  const key = error.issues[0]?.message ?? 'emailInvalid';
  return { status: 'error', message: t(key, { min: MIN_PASSWORD_LENGTH }), values };
}
