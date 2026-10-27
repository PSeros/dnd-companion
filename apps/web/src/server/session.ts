import 'server-only';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import type { AuthenticatedUser } from './authService';
import { serverContainer } from './compositionRoot';

/** Pro Request nur einmal aufgelöst, egal wie viele Komponenten fragen. */
export const currentUser = cache(async (): Promise<AuthenticatedUser | null> => serverContainer().auth.currentUser());

export async function requireUser(): Promise<AuthenticatedUser> {
  const user = await currentUser();
  if (user === null) {
    redirect('/login');
  }
  return user;
}
