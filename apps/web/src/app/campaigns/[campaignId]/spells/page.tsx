import { campaignScope } from '@/features/compendium/compendiumScope';
import { SpellCatalogView } from '@/features/compendium/components/SpellCatalogView';
import { type SearchParamValues, spellFilterFromParams } from '@/features/compendium/spellFilterParams';

export default async function CampaignSpellsPage(props: {
  readonly params: Promise<{ campaignId: string }>;
  readonly searchParams: Promise<SearchParamValues>;
}) {
  const [{ campaignId }, params] = await Promise.all([props.params, props.searchParams]);
  return <SpellCatalogView filter={spellFilterFromParams(params)} scope={await campaignScope(campaignId)} />;
}
