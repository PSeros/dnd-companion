import { FeatureDetail } from '@/features/compendium/components/FeatureDetail';
import { loadFeature } from '@/features/compendium/loadFeature';

export default async function CampaignAbilityPage({
  params,
}: {
  readonly params: Promise<{ campaignId: string; slug: string }>;
}) {
  const { campaignId, slug } = await params;
  const view = await loadFeature(slug, undefined, campaignId);
  return <FeatureDetail view={view} backHref={`/campaigns/${campaignId}/abilities`} campaignId={campaignId} />;
}
