import { wikiLinkPreview } from '@/features/wiki/wikiLinkEndpoints';

export async function GET(
  request: Request,
  { params }: { readonly params: Promise<{ campaignId: string }> },
): Promise<Response> {
  return wikiLinkPreview(request, (await params).campaignId);
}
