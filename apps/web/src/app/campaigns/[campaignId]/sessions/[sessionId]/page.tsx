import { PlaySessionScreen } from '@/features/sessions/components/PlaySessionScreen';

export default async function PlaySessionPage({
  params,
}: {
  readonly params: Promise<{ campaignId: string; sessionId: string }>;
}) {
  const { campaignId, sessionId } = await params;
  return <PlaySessionScreen campaignId={campaignId} sessionId={sessionId} />;
}
