import { createDatabase } from '@/infrastructure/db/database';
import { migrateDatabase } from '@/infrastructure/db/migrate';
import { runsOnVercel, serverEnv } from './env';

/**
 * Auf Vercel migriert der Build (apps/web/vercel.json): Den Ordner `drizzle/` gibt es im Funktionspaket nicht, und
 * Kaltstarts mehrerer Instanzen würden gleichzeitig migrieren.
 */
export async function prepareServer(): Promise<void> {
  if (runsOnVercel()) {
    return;
  }
  await migrateDatabase(createDatabase(serverEnv().DATABASE_URL));
}
