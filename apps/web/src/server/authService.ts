import type { UserId } from '@dnd/domain';

export interface AuthenticatedUser {
  readonly id: UserId;
  readonly name: string;
  readonly email: string;
}

export type AuthFailure = 'emailTaken' | 'invalidCredentials' | 'invalidEmail' | 'invalidPassword' | 'unknown';

export type AuthResult = { readonly ok: true } | { readonly ok: false; readonly failure: AuthFailure };

export interface Registration {
  readonly name: string;
  readonly email: string;
  readonly password: string;
}

export interface Credentials {
  readonly email: string;
  readonly password: string;
}

export interface PasswordReset {
  readonly userId: UserId;
  readonly password: string;
}

/** Port für die Anmeldung – die konkrete Bibliothek (Better-Auth) bleibt hinter dem Adapter verborgen. */
export interface AuthService {
  currentUser(): Promise<AuthenticatedUser | null>;
  register(registration: Registration): Promise<AuthResult>;
  signIn(credentials: Credentials): Promise<AuthResult>;
  signOut(): Promise<void>;
  /** Meldet das Konto überall ab und hier mit dem neuen Passwort wieder an. */
  resetPassword(reset: PasswordReset): Promise<AuthResult>;
}

export const MIN_PASSWORD_LENGTH = 8;
