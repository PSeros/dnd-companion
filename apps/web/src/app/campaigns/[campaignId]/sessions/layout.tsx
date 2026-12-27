import type { ReactNode } from 'react';
import { LiveTopics } from '@/features/combat/live/LiveTopics';
import { SessionList } from '@/features/sessions/components/SessionList';
import { loadPlaySessions } from '@/features/sessions/loadSessions';

export default async function SessionsLayout(props: {
  readonly children: ReactNode;
  readonly params: Promise<{ campaignId: string }>;
}) {
  const { campaignId } = await props.params;
  const sessions = await loadPlaySessions(campaignId);
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
      <LiveTopics interests={['sessions']} />
      <SessionList campaignId={campaignId} sessions={sessions} />
      <div className="min-w-0 flex-1">{props.children}</div>
    </div>
  );
}
