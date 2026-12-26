import { getCreatureOptions } from '@/features/characters/creatures/creatureOptionsEndpoint';

export async function GET(request: Request): Promise<Response> {
  return getCreatureOptions(request);
}
