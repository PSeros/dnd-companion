import 'server-only';
import { z } from 'zod';

const serverEnvSchema = z.object({
  DATABASE_URL: z.url(),
  BETTER_AUTH_SECRET: z.string().min(32, 'BETTER_AUTH_SECRET muss mindestens 32 Zeichen lang sein'),
  BETTER_AUTH_URL: z.url(),
  /** Ordner mit Inhaltspaketen der Instanz (docs/content-packs.md); ohne Angabe gibt es nur das SRD */
  CONTENT_PACKS_DIR: z.string().trim().min(1).optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

let cachedEnv: ServerEnv | undefined;

export function serverEnv(): ServerEnv {
  cachedEnv ??= serverEnvSchema.parse(process.env);
  return cachedEnv;
}

/** Öffentliche Basis-URL ohne abschließenden Schrägstrich, z. B. für Einladungslinks. */
export function publicBaseUrl(): string {
  return serverEnv().BETTER_AUTH_URL.replace(/\/$/, '');
}
