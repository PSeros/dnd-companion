import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { WikiPageEditor } from '@/features/wiki/components/WikiPageEditor';
import { loadWikiLinkTargets, loadWikiPage, loadWikiPages, loadWikiTemplates } from '@/features/wiki/loadWiki';

export default async function EditWikiPageRoute({
  params,
}: {
  readonly params: Promise<{ campaignId: string; pageId: string }>;
}) {
  const { campaignId, pageId } = await params;
  const [page, pages, templates, campaign] = await Promise.all([
    loadWikiPage(campaignId, pageId),
    loadWikiPages(campaignId),
    loadWikiTemplates(campaignId),
    loadCampaignOverview(campaignId),
  ]);
  return (
    <WikiPageEditor
      key={page.id}
      campaignId={campaignId}
      page={page}
      pages={pages}
      templates={templates}
      canWriteSecrets={campaign.viewerRole === 'gm'}
      knownLinks={Object.keys(await loadWikiLinkTargets(campaignId, page))}
    />
  );
}
