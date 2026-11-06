import { wikiLinkRules } from '@/features/wiki/wikiLinkEndpoints';

export async function GET(
  request: Request,
  { params }: { readonly params: Promise<{ campaignId: string }> },
): Promise<Response> {
  return wikiLinkRules(request, (await params).campaignId);
}
