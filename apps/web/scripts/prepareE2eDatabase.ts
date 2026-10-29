/**
 * Bereitet die Datenbank der Akzeptanztests vor (playwright.config.ts): legt sie an, migriert sie und lädt die
 * Test-Inhaltspakete hoch. Die Tests haben eine eigene Datenbank, weil sie Pakete ersetzen und viele Konten anlegen.
 */
import { Client } from 'pg';
import { DrizzleContentPackStore } from '../src/infrastructure/compendium/contentPacks/drizzleContentPackStore';
import { readContentPacks } from '../src/infrastructure/compendium/contentPacks/loadContentPacks';
import { closeDatabase, createDatabase } from '../src/infrastructure/db/database';
import { migrateDatabase } from '../src/infrastructure/db/migrate';

const FIXTURE_PACKS = new URL('../../../e2e/fixtures/content-packs', import.meta.url).pathname;

const databaseUrl = new URL(process.env.DATABASE_URL ?? '');
await createIfMissing(databaseUrl);
const database = createDatabase(databaseUrl.href);
try {
  await migrateDatabase(database);
  const { folders } = await readContentPacks(FIXTURE_PACKS);
  await new DrizzleContentPackStore(database).replaceAll(folders, new Date());
} finally {
  await closeDatabase(database);
}

async function createIfMissing(url: URL): Promise<void> {
  const name = url.pathname.slice(1);
  const maintenance = new URL(url);
  maintenance.pathname = '/postgres';
  const client = new Client({ connectionString: maintenance.href });
  await client.connect();
  try {
    const existing = await client.query('select 1 from pg_database where datname = $1', [name]);
    if (existing.rowCount === 0) {
      await client.query(`create database "${name}"`);
    }
  } finally {
    await client.end();
  }
}
