import { SpellDetail } from '@/features/compendium/components/SpellDetail';
import { loadSpell } from '@/features/compendium/loadSpell';

export default async function CampaignSpellPage({
  params,
}: {
  readonly params: Promise<{ campaignId: string; slug: string }>;
}) {
  const { campaignId, slug } = await params;
  const view = await loadSpell(slug, undefined, campaignId);
  return <SpellDetail view={view} backHref={`/campaigns/${campaignId}/spells`} campaignId={campaignId} />;
}
