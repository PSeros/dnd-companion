import { getTranslations } from 'next-intl/server';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { ConditionList } from '@/features/compendium/components/ConditionList';
import { serverContainer } from '@/server/compositionRoot';

/** Regeln des Abenteuers: vorerst das Zustands-Glossar in dessen Regelversion */
export default async function CampaignRulesPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const campaign = await loadCampaignOverview((await params).campaignId);
  const [t, conditions] = await Promise.all([
    getTranslations('conditions'),
    serverContainer().useCases.listConditions.execute({ edition: campaign.edition }),
  ]);
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">{t('title')}</h2>
        <p className="mt-1 text-muted-foreground">{t('subtitle')}</p>
      </div>
      <ConditionList conditions={conditions} />
    </div>
  );
}
