import 'server-only';
import { getTranslations } from 'next-intl/server';
import type { FormState } from './formState';
import { userFacingMessageKey } from './userFacingError';

export type ActionOutcome<T> =
  { readonly ok: true; readonly value: T } | { readonly ok: false; readonly state: FormState };

/** Führt einen Use Case aus und übersetzt erwartbare Fehler in eine Formularmeldung. */
export async function attemptAction<T>(work: () => Promise<T>): Promise<ActionOutcome<T>> {
  try {
    return { ok: true, value: await work() };
  } catch (error) {
    return { ok: false, state: await toFormState(error) };
  }
}

export async function invalidInputState(): Promise<FormState> {
  const t = await getTranslations();
  return { status: 'error', message: t('errors.invalidInput') };
}

async function toFormState(error: unknown): Promise<FormState> {
  const key = userFacingMessageKey(error);
  if (key === null) {
    throw error;
  }
  const t = await getTranslations();
  return { status: 'error', message: t(key) };
}
