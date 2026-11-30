import { exportEncounterFile } from '@/features/combat/import/exportEndpoint';

export async function GET(
  _request: Request,
  { params }: { readonly params: Promise<{ campaignId: string; encounterId: string }> },
): Promise<Response> {
  return exportEncounterFile(await params);
}
