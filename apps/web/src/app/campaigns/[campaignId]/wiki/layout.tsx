import type { ReactNode } from 'react';
import { LiveTopics } from '@/features/combat/live/LiveTopics';
import { WikiTree } from '@/features/wiki/components/WikiTree';
import { loadWikiPages } from '@/features/wiki/loadWiki';

export default async function WikiLayout(props: {
  readonly children: ReactNode;
  readonly params: Promise<{ campaignId: string }>;
}) {
  const { campaignId } = await props.params;
  const pages = await loadWikiPages(campaignId);
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
      <LiveTopics interests={['wiki']} />
      <WikiTree campaignId={campaignId} pages={pages} />
      <div className="min-w-0 flex-1">{props.children}</div>
    </div>
  );
}
