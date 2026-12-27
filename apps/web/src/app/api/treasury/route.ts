import { getTreasury } from '@/features/characters/inventory/treasuryEndpoint';

export async function GET(request: Request): Promise<Response> {
  return getTreasury(request);
}
