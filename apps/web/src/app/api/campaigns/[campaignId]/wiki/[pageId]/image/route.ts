import { getWikiPageImage } from '@/features/wiki/wikiImageEndpoint';

export async function GET(
  _request: Request,
  { params }: { readonly params: Promise<{ campaignId: string; pageId: string }> },
): Promise<Response> {
  return getWikiPageImage(await params);
}
