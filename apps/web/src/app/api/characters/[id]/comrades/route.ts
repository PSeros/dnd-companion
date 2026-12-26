import { getComradeTargets } from '@/features/characters/spells/comradesEndpoint';

export async function GET(
  _request: Request,
  { params }: { readonly params: Promise<{ id: string }> },
): Promise<Response> {
  return getComradeTargets(await params);
}
