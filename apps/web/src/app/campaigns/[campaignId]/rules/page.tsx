import { getTranslations } from 'next-intl/server';
import { CampaignRulesForm } from '@/features/campaigns/components/CampaignRulesForm';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { requireGameMaster } from '@/features/combat/loadCombatPage';

/** Optionale Regeln des Abenteuers, nur für die Spielleitung */
export default async function CampaignRulesPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params;
  await requireGameMaster(campaignId);
  const [t, campaign] = await Promise.all([getTranslations('campaignRules'), loadCampaignOverview(campaignId)]);
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-2xl font-semibold">{t('title')}</h2>
        <p className="mt-1 text-muted-foreground">{t('subtitle')}</p>
      </div>
      <CampaignRulesForm campaignId={campaign.id} rules={campaign.rules} />
    </section>
  );
}
