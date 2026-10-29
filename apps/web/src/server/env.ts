import 'server-only';
import { z } from 'zod';

const serverEnvSchema = z.object({
  DATABASE_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(32, 'BETTER_AUTH_SECRET muss mindestens 32 Zeichen lang sein'),
  /** Öffentliche Adresse der App; auf Vercel ohne Angabe die Produktionsdomain des Projekts */
  BETTER_AUTH_URL: z.url(),
  /** `invite`: Nach dem ersten Konto nur noch mit Einladungslink. `open` etwa für Entwicklung und E2E-Tests. */
  REGISTRATION: z.enum(['invite', 'open']).default('invite'),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cachedEnv: ServerEnv | undefined;

export function serverEnv(): ServerEnv {
  cachedEnv ??= serverEnvSchema.parse({
    ...process.env,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL ?? httpsOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL),
  });
  return cachedEnv;
}

/** Vercel setzt `VERCEL=1` im Build und in den Funktionen. */
export function runsOnVercel(): boolean {
  return process.env.VERCEL === '1';
}

/** Vorschau-Deployments auf Vercel haben eigene Adressen, von denen Anmeldungen kommen dürfen. */
export function vercelPreviewOrigins(): string[] {
  return [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL].flatMap((host) => httpsOrigin(host) ?? []);
}

/** Öffentliche Basis-URL ohne abschließenden Schrägstrich, z. B. für Einladungslinks. */
export function publicBaseUrl(): string {
  return serverEnv().BETTER_AUTH_URL.replace(/\/$/, '');
}

function httpsOrigin(host: string | undefined): string | undefined {
  return host === undefined || host === '' ? undefined : `https://${host}`;
}
