import { migrateDatabase } from '@/infrastructure/db/migrate';
import { runsOnVercel } from './env';
import { serverDatabase } from './serverDatabase';

/**
 * Auf Vercel migriert der Build (apps/web/vercel.json): Den Ordner `drizzle/` gibt es im Funktionspaket nicht, und
 * Kaltstarts mehrerer Instanzen würden gleichzeitig migrieren.
 */
export async function prepareServer(): Promise<void> {
  if (runsOnVercel()) {
    return;
  }
  await migrateDatabase(serverDatabase());
}
