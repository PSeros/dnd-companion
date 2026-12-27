import { gmToChoose } from '@/features/campaigns/gmToChoose';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { LiveTopics } from '@/features/combat/live/LiveTopics';
import { loadLinkTargetsIn, loadWikiPages } from '@/features/wiki/loadWiki';
import { requireUser } from '@/server/session';
import { loadPlaySession } from '../loadSessions';
import { SessionReader } from './SessionReader';

/** Eine Session zum Lesen; die Chronik zeigt so auch die neueste, ohne erst weiterzuleiten. */
export async function PlaySessionScreen(props: { readonly campaignId: string; readonly sessionId: string }) {
  const { campaignId, sessionId } = props;
  const [session, pages, campaign, user] = await Promise.all([
    loadPlaySession(campaignId, sessionId),
    loadWikiPages(campaignId),
    loadCampaignOverview(campaignId),
    requireUser(),
  ]);
  const texts = [session.recap, session.report, ...session.contributions.map((contribution) => contribution.body)];
  return (
    <>
      <LiveTopics interests={['sessions', 'wiki']} />
      <SessionReader
        campaignId={campaignId}
        session={session}
        targets={await loadLinkTargetsIn(campaignId, texts)}
        pages={pages}
        members={campaign.members
          .filter((member) => member.userId !== user.id)
          .map((member) => ({ userId: member.userId, name: member.displayName ?? '' }))}
        gmUserId={gmToChoose(campaign, user.id)}
        canWriteSecrets={campaign.viewerRole === 'gm'}
      />
    </>
  );
}
