import 'server-only';
import { isDatabaseReachable } from '@/infrastructure/db/database';
import { serverContainer } from './compositionRoot';

export interface HealthReport {
  readonly status: 'ok' | 'degraded';
  readonly database: 'ok' | 'unreachable';
}

export async function checkHealth(): Promise<HealthReport> {
  const databaseOk = await isDatabaseReachable(serverContainer().database);
  return {
    status: databaseOk ? 'ok' : 'degraded',
    database: databaseOk ? 'ok' : 'unreachable',
  };
}
