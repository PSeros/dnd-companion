import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';
import { MIN_PASSWORD_LENGTH } from '@/server/authService';
import type { Database } from '../db/database';
import * as authSchema from '../db/schema/auth';

export interface BetterAuthConfig {
  readonly database: Database;
  readonly secret: string;
  readonly baseUrl: string;
  /** Weitere Adressen, von denen Anmeldungen kommen dürfen (Vorschau-Deployments) */
  readonly trustedOrigins: readonly string[];
}

export type BetterAuth = ReturnType<typeof createBetterAuth>;

export function createBetterAuth(config: BetterAuthConfig) {
  return betterAuth({
    secret: config.secret,
    baseURL: config.baseUrl,
    trustedOrigins: [...config.trustedOrigins],
    database: drizzleAdapter(config.database, { provider: 'pg', schema: authSchema }),
    emailAndPassword: { enabled: true, minPasswordLength: MIN_PASSWORD_LENGTH, autoSignIn: true },
    // Konten entstehen nur über die Server Action, die vorher die Einladung prüft; `auth.api` umgeht diese Sperre.
    disabledPaths: ['/sign-up/email'],
    // Muss das letzte Plugin sein: setzt Cookies aus Server Actions heraus.
    plugins: [nextCookies()],
  });
}
