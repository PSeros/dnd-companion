import { createDatabase, type Database, LONG_LIVED_POOL, SHORT_LIVED_POOL } from '@/infrastructure/db/database';
import { runsOnVercel, serverEnv } from './env';

/** Der Pool entsteht beim ersten Aufruf im Prozess; Start und Composition Root brauchen deshalb dieselben Einstellungen. */
export function serverDatabase(): Database {
  return createDatabase(serverEnv().DATABASE_URL, runsOnVercel() ? SHORT_LIVED_POOL : LONG_LIVED_POOL);
}
