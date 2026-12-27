import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { gmToChoose } from '@/features/campaigns/gmToChoose';
import { LiveTopics } from '@/features/combat/live/LiveTopics';
import { WikiPageReader } from '@/features/wiki/components/WikiPageReader';
import { loadWikiLinkTargets, loadWikiPage } from '@/features/wiki/loadWiki';
import { requireUser } from '@/server/session';

export default async function WikiPageRoute({
  params,
}: {
  readonly params: Promise<{ campaignId: string; pageId: string }>;
}) {
  const { campaignId, pageId } = await params;
  const [page, campaign, user] = await Promise.all([
    loadWikiPage(campaignId, pageId),
    loadCampaignOverview(campaignId),
    requireUser(),
  ]);
  const members = campaign.members
    .filter((member) => member.userId !== page.authorId && member.userId !== user.id)
    .map((member) => ({ userId: member.userId, name: member.displayName ?? '' }));
  return (
    <>
      <LiveTopics interests={['wiki', 'sessions']} />
      <WikiPageReader
        campaignId={campaignId}
        page={page}
        targets={await loadWikiLinkTargets(campaignId, page)}
        members={members}
        gmUserId={gmToChoose(campaign, user.id)}
      />
    </>
  );
}
