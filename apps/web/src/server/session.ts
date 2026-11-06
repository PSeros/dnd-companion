import 'server-only';
import { notFound, redirect } from 'next/navigation';
import { connection } from 'next/server';
import { cache } from 'react';
import type { AuthenticatedUser } from './authService';
import { serverContainer } from './compositionRoot';

/**
 * Pro Request nur einmal aufgelöst, egal wie viele Komponenten fragen. `connection()` zuerst: Eine Sitzung gibt es nur
 * zur Laufzeit, und so braucht `next build` (Vercel, Docker) beim Vorrendern keine Laufzeit-Umgebungsvariablen.
 */
export const currentUser = cache(async (): Promise<AuthenticatedUser | null> => {
  await connection();
  return serverContainer().auth.currentUser();
});

export async function requireUser(): Promise<AuthenticatedUser> {
  const user = await currentUser();
  if (user === null) {
    redirect('/login');
  }
  return user;
}

export const currentUserIsAdmin = cache(async (): Promise<boolean> => {
  const user = await currentUser();
  return user !== null && serverContainer().useCases.checkInstanceAdmin.execute({ userId: user.id });
});

/** Für alle anderen gibt es die Verwaltung nicht; die Use Cases prüfen das Recht noch einmal selbst. */
export async function requireInstanceAdmin(): Promise<AuthenticatedUser> {
  const user = await requireUser();
  if (!(await currentUserIsAdmin())) {
    notFound();
  }
  return user;
}
