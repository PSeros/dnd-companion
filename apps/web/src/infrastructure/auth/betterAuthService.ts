import { asUserId } from '@dnd/domain';
import { APIError } from 'better-auth';
import { headers } from 'next/headers';
import type {
  AuthenticatedUser,
  AuthFailure,
  AuthResult,
  AuthService,
  Credentials,
  PasswordReset,
  Registration,
} from '@/server/authService';
import type { BetterAuth } from './betterAuth';

const FAILURE_BY_CODE: Readonly<Record<string, AuthFailure>> = {
  USER_ALREADY_EXISTS: 'emailTaken',
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'emailTaken',
  INVALID_EMAIL_OR_PASSWORD: 'invalidCredentials',
  INVALID_PASSWORD: 'invalidCredentials',
  INVALID_EMAIL: 'invalidEmail',
  PASSWORD_TOO_SHORT: 'invalidPassword',
  PASSWORD_TOO_LONG: 'invalidPassword',
};

export class BetterAuthService implements AuthService {
  constructor(private readonly auth: BetterAuth) {}

  async currentUser(): Promise<AuthenticatedUser | null> {
    const session = await this.auth.api.getSession({ headers: await headers() });
    if (session === null) {
      return null;
    }
    return { id: asUserId(session.user.id), name: session.user.name, email: session.user.email };
  }

  async register(registration: Registration): Promise<AuthResult> {
    const requestHeaders = await headers();
    return attempt(() => this.auth.api.signUpEmail({ body: { ...registration }, headers: requestHeaders }));
  }

  async signIn(credentials: Credentials): Promise<AuthResult> {
    const requestHeaders = await headers();
    return attempt(() => this.auth.api.signInEmail({ body: { ...credentials }, headers: requestHeaders }));
  }

  async signOut(): Promise<void> {
    await this.auth.api.signOut({ headers: await headers() });
  }

  /** Better-Auth kennt ein Zurücksetzen nur per E-Mail; ohne Versand bleibt der Weg über die internen Bausteine. */
  async resetPassword(reset: PasswordReset): Promise<AuthResult> {
    const context = await this.auth.$context;
    const { minPasswordLength, maxPasswordLength } = context.password.config;
    if (reset.password.length < minPasswordLength || reset.password.length > maxPasswordLength) {
      return { ok: false, failure: 'invalidPassword' };
    }
    const account = await context.internalAdapter.findUserById(reset.userId);
    if (account === null) {
      return { ok: false, failure: 'unknown' };
    }
    await context.internalAdapter.updatePassword(reset.userId, await context.password.hash(reset.password));
    await context.internalAdapter.deleteUserSessions(reset.userId);
    return this.signIn({ email: account.email, password: reset.password });
  }
}

async function attempt(call: () => Promise<unknown>): Promise<AuthResult> {
  try {
    await call();
    return { ok: true };
  } catch (error) {
    return { ok: false, failure: toFailure(error) };
  }
}

function toFailure(error: unknown): AuthFailure {
  if (!(error instanceof APIError)) {
    throw error;
  }
  const code = typeof error.body?.code === 'string' ? error.body.code : '';
  return FAILURE_BY_CODE[code] ?? 'unknown';
}
