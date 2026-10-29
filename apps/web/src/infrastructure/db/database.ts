import { attachDatabasePool } from '@vercel/functions';
import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

export type Database = ReturnType<typeof createDatabase>;

/** Transaktionskontext – Repositories arbeiten ausschließlich innerhalb einer Unit of Work. */
export type Transaction = Parameters<Parameters<Database['transaction']>[0]>[0];

export function createDatabase(databaseUrl: string) {
  return drizzle(sharedConnectionPool(databaseUrl), { schema });
}

/** Für Skripte: Ohne geschlossenen Pool beendet sich der Node-Prozess nicht. */
export async function closeDatabase(database: Database): Promise<void> {
  for (const [url, pool] of globalForPools.postgresPools ?? []) {
    if (pool === database.$client) {
      globalForPools.postgresPools?.delete(url);
    }
  }
  await database.$client.end();
}

const globalForPools = globalThis as typeof globalThis & { postgresPools?: Map<string, Pool> };

/**
 * Next.js lädt Servercode in mehreren Modul-Instanzen (Instrumentation, RSC, Server Actions, Hot Reload).
 * Global geteilt wird deshalb nur der Connection-Pool – niemals eigene Klassen, sonst schlagen
 * instanceof-Prüfungen über Instanzgrenzen hinweg fehl.
 */
function sharedConnectionPool(databaseUrl: string): Pool {
  globalForPools.postgresPools ??= new Map();
  let pool = globalForPools.postgresPools.get(databaseUrl);
  if (pool === undefined) {
    pool = new Pool({ connectionString: databaseUrl, max: 10, idleTimeoutMillis: 5_000 });
    // Auf Vercel gibt das freie Verbindungen zurück, bevor die Funktion einfriert; anderswo wirkungslos.
    attachDatabasePool(pool);
    globalForPools.postgresPools.set(databaseUrl, pool);
  }
  return pool;
}

export async function isDatabaseReachable(database: Database): Promise<boolean> {
  try {
    await database.execute(sql`select 1`);
    return true;
  } catch {
    return false;
  }
}

const UNIQUE_VIOLATION = '23505';

export function isUniqueViolation(error: unknown): boolean {
  return postgresErrorCode(error) === UNIQUE_VIOLATION;
}

function postgresErrorCode(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined;
  }
  // Drizzle verpackt Treiberfehler; der Postgres-Code steckt dann in `cause`.
  const { code, cause } = error as { code?: unknown; cause?: unknown };
  return typeof code === 'string' ? code : postgresErrorCode(cause);
}
