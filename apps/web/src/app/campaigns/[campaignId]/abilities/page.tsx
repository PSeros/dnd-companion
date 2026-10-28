import { campaignScope } from '@/features/compendium/compendiumScope';
import { FeatureCatalogView } from '@/features/compendium/components/FeatureCatalogView';
import { featureFilterFromParams } from '@/features/compendium/featureFilterParams';
import type { SearchParamValues } from '@/features/compendium/urlParams';

export default async function CampaignAbilitiesPage(props: {
  readonly params: Promise<{ campaignId: string }>;
  readonly searchParams: Promise<SearchParamValues>;
}) {
  const [{ campaignId }, params] = await Promise.all([props.params, props.searchParams]);
  return <FeatureCatalogView filter={featureFilterFromParams(params)} scope={await campaignScope(campaignId)} />;
}
