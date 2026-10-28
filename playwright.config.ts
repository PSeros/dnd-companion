import { fileURLToPath } from 'node:url';
import { defineConfig, devices } from '@playwright/test';

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;

/** Standard: Production-Build (realistisch, keine Kompilierzeiten). E2E_SERVER=dev nutzt den schnellen Dev-Server. */
const SERVER_COMMAND =
  process.env.E2E_SERVER === 'dev'
    ? `pnpm --filter @dnd/web exec next dev --port ${PORT}`
    : `pnpm --filter @dnd/web build && pnpm --filter @dnd/web exec next start --port ${PORT}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: BASE_URL,
    locale: 'de-DE',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: SERVER_COMMAND,
    url: BASE_URL,
    reuseExistingServer: !process.env.CI,
    timeout: 300_000,
    env: {
      BETTER_AUTH_URL: BASE_URL,
      CONTENT_PACKS_DIR: fileURLToPath(new URL('./e2e/fixtures/content-packs', import.meta.url)),
    },
  },
});
