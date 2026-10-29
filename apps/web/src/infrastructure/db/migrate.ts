import path from 'node:path';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import type { Database } from './database';

/** Migrationsordner relativ zu apps/web – gilt im Dev-Server wie im Standalone-Build. */
const MIGRATIONS_FOLDER = path.join(process.cwd(), 'drizzle');

export async function migrateDatabase(database: Database): Promise<void> {
  await migrate(database, { migrationsFolder: MIGRATIONS_FOLDER });
}
