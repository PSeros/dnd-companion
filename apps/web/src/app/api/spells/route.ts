import { getSpellOptions } from '@/features/characters/spells/spellOptionsEndpoint';

export async function GET(request: Request): Promise<Response> {
  return getSpellOptions(request);
}
