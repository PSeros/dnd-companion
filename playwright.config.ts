import { defineConfig, devices } from '@playwright/test';
import { INVITE_ONLY_SERVER, OPEN_SERVER } from './e2e/servers';

const DEV_SERVER = process.env.E2E_SERVER === 'dev';
const portOf = (server: string) => new URL(server).port;

/** Eigene Datenbank neben der Entwicklungsdatenbank: Die Tests ersetzen die Inhaltspakete und legen viele Konten an. */
function e2eDatabaseUrl(): string {
  const url = new URL(process.env.DATABASE_URL ?? 'postgres://companion:companion@localhost:5432/companion');
  url.pathname = '/companion_e2e';
  return url.href;
}

const SERVER_ENV = {
  DATABASE_URL: e2eDatabaseUrl(),
  BETTER_AUTH_SECRET: 'nur-fuer-akzeptanztests-und-mindestens-32-zeichen',
};

const PREPARE_DATABASE = 'pnpm --filter @dnd/web exec tsx scripts/prepareE2eDatabase.ts';

/** Standard: Production-Build (realistisch, keine Kompilierzeiten). E2E_SERVER=dev nutzt den schnellen Dev-Server. */
const OPEN_SERVER_COMMAND = DEV_SERVER
  ? `${PREPARE_DATABASE} && pnpm --filter @dnd/web exec next dev --port ${portOf(OPEN_SERVER)}`
  : `${PREPARE_DATABASE} && pnpm --filter @dnd/web build && pnpm --filter @dnd/web exec next start --port ${portOf(OPEN_SERVER)}`;

const INVITE_ONLY_SPEC = /inviteOnlyRegistration\.spec\.ts/;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: OPEN_SERVER,
    locale: 'de-DE',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] }, testIgnore: INVITE_ONLY_SPEC },
    { name: 'mobile', use: { ...devices['Pixel 7'] }, testIgnore: INVITE_ONLY_SPEC },
    // Ein zweiter Dev-Server im selben Ordner startet nicht; der Server mit Einladungspflicht braucht den Build.
    ...(DEV_SERVER
      ? []
      : [
          {
            name: 'invite-only',
            use: { ...devices['Desktop Chrome'], baseURL: INVITE_ONLY_SERVER },
            testMatch: INVITE_ONLY_SPEC,
          },
        ]),
  ],
  // Playwright startet die Server nacheinander: Der zweite nutzt Build und Datenbank des ersten.
  webServer: [
    {
      command: OPEN_SERVER_COMMAND,
      url: OPEN_SERVER,
      reuseExistingServer: !process.env.CI,
      timeout: 300_000,
      env: { ...SERVER_ENV, BETTER_AUTH_URL: OPEN_SERVER, REGISTRATION: 'open' },
    },
    ...(DEV_SERVER
      ? []
      : [
          {
            command: `pnpm --filter @dnd/web exec next start --port ${portOf(INVITE_ONLY_SERVER)}`,
            url: INVITE_ONLY_SERVER,
            reuseExistingServer: !process.env.CI,
            timeout: 60_000,
            env: { ...SERVER_ENV, BETTER_AUTH_URL: INVITE_ONLY_SERVER, REGISTRATION: 'invite' },
          },
        ]),
  ],
});
