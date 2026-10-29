import { getPortrait } from '@/features/characters/portraitEndpoint';

export async function GET(
  _request: Request,
  { params }: { readonly params: Promise<{ id: string }> },
): Promise<Response> {
  return getPortrait(await params);
}
