/**
 * Lädt die Inhaltspakete eines Ordners in die Datenbank der Instanz (siehe docs/content-packs.md):
 *
 *   pnpm content:push <ordner>
 *
 * Prüft vorher wie `content:check` und lädt nur ohne Fehler hoch. Danach gelten genau die Pakete des Ordners; was dort
 * fehlt, verschwindet aus der Instanz. Die Datenbank kommt aus DATABASE_URL (Entwicklung: apps/web/.env.local).
 */
import { DrizzleContentPackStore } from '../src/infrastructure/compendium/contentPacks/drizzleContentPackStore';
import { closeDatabase, createDatabase } from '../src/infrastructure/db/database';
import { directoryArgument, reportContentPacks } from './contentPackReport';

const databaseUrl = process.env.DATABASE_URL;
if (databaseUrl === undefined) {
  throw new Error('DATABASE_URL fehlt – die Adresse der Datenbank, in die die Pakete sollen');
}

const { folders, valid } = await reportContentPacks(directoryArgument('content:push'));
if (valid) {
  const database = createDatabase(databaseUrl);
  try {
    await new DrizzleContentPackStore(database).replaceAll(folders, new Date());
    console.log(`→ ${folders.length} Paket(e) in ${new URL(databaseUrl).host} hochgeladen`);
  } finally {
    await closeDatabase(database);
  }
} else {
  console.error('→ Nichts hochgeladen: erst die Fehler beheben.');
  process.exitCode = 1;
}
