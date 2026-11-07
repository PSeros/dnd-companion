/**
 * Bereitet die Datenbank der Akzeptanztests vor (playwright.config.ts): legt sie neu an, migriert sie und lädt die
 * Test-Inhaltspakete hoch. Die Tests haben eine eigene Datenbank, weil sie Pakete ersetzen und viele Konten anlegen.
 * Jeder Lauf beginnt leer: Über viele Läufe sammelten sich sonst Tausende Konten, und die Kontenliste der Verwaltung
 * wurde dadurch zu langsam für die Tests.
 */
import { Client } from 'pg';
import { DrizzleContentPackStore } from '../src/infrastructure/compendium/contentPacks/drizzleContentPackStore';
import { readContentPacks } from '../src/infrastructure/compendium/contentPacks/loadContentPacks';
import { closeDatabase, createDatabase } from '../src/infrastructure/db/database';
import { migrateDatabase } from '../src/infrastructure/db/migrate';

const FIXTURE_PACKS = new URL('../../../e2e/fixtures/content-packs', import.meta.url).pathname;

const databaseUrl = new URL(process.env.DATABASE_URL ?? '');
await recreate(databaseUrl);
const database = createDatabase(databaseUrl.href);
try {
  await migrateDatabase(database);
  const { folders } = await readContentPacks(FIXTURE_PACKS);
  await new DrizzleContentPackStore(database).replaceAll(folders, new Date());
} finally {
  await closeDatabase(database);
}

async function recreate(url: URL): Promise<void> {
  const name = url.pathname.slice(1);
  const maintenance = new URL(url);
  maintenance.pathname = '/postgres';
  const client = new Client({ connectionString: maintenance.href });
  await client.connect();
  try {
    await client.query(`drop database if exists "${name}" with (force)`);
    await client.query(`create database "${name}"`);
  } finally {
    await client.end();
  }
}
