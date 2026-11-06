import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { SessionEditor } from '@/features/sessions/components/SessionEditor';
import { loadPlaySession } from '@/features/sessions/loadSessions';
import { loadLinkTargetsIn, loadWikiPages } from '@/features/wiki/loadWiki';

export default async function EditPlaySessionPage({
  params,
}: {
  readonly params: Promise<{ campaignId: string; sessionId: string }>;
}) {
  const { campaignId, sessionId } = await params;
  const [session, pages, campaign] = await Promise.all([
    loadPlaySession(campaignId, sessionId),
    loadWikiPages(campaignId),
    loadCampaignOverview(campaignId),
  ]);
  return (
    <SessionEditor
      key={session.id}
      campaignId={campaignId}
      session={session}
      pages={pages}
      knownLinks={Object.keys(await loadLinkTargetsIn(campaignId, [session.recap, session.report]))}
      canWriteSecrets={campaign.viewerRole === 'gm'}
    />
  );
}
