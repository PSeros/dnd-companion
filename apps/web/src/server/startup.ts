import { createDatabase } from '@/infrastructure/db/database';
import { migrateDatabase } from '@/infrastructure/db/migrate';
import { serverEnv } from './env';

export async function prepareServer(): Promise<void> {
  await migrateDatabase(createDatabase(serverEnv().DATABASE_URL));
}
