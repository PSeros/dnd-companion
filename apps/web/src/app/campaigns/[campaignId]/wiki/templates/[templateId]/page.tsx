import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { WikiTemplateEditor } from '@/features/wiki/components/WikiTemplateEditor';
import { loadWikiTemplate } from '@/features/wiki/loadWiki';

export default async function WikiTemplatePage({
  params,
}: {
  readonly params: Promise<{ campaignId: string; templateId: string }>;
}) {
  const { campaignId, templateId } = await params;
  const [template, campaign] = await Promise.all([
    loadWikiTemplate(campaignId, templateId),
    loadCampaignOverview(campaignId),
  ]);
  return (
    <WikiTemplateEditor
      key={template.id}
      campaignId={campaignId}
      template={template}
      canWriteSecrets={campaign.viewerRole === 'gm'}
    />
  );
}
