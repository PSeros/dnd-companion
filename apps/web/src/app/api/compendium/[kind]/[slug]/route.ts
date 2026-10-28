import { getRuleTooltip } from '@/features/compendium/ruleTooltipEndpoint';

export async function GET(
  request: Request,
  { params }: { readonly params: Promise<{ kind: string; slug: string }> },
): Promise<Response> {
  return getRuleTooltip(request, await params);
}
