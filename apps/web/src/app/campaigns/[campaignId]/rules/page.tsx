import { getTranslations } from 'next-intl/server';
import { CampaignRulesForm } from '@/features/campaigns/components/CampaignRulesForm';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { ConditionList } from '@/features/compendium/components/ConditionList';
import { serverContainer } from '@/server/compositionRoot';

/** Regeln des Abenteuers: optionale Regeln der SL und das Zustands-Glossar in dessen Regelversion */
export default async function CampaignRulesPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const campaign = await loadCampaignOverview((await params).campaignId);
  const [t, rulesText, conditions] = await Promise.all([
    getTranslations('conditions'),
    getTranslations('campaignRules'),
    serverContainer().useCases.listConditions.execute({ edition: campaign.edition }),
  ]);
  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <div>
          <h2 className="text-2xl font-semibold">{rulesText('title')}</h2>
          <p className="mt-1 text-muted-foreground">{rulesText('subtitle')}</p>
        </div>
        <CampaignRulesForm
          campaignId={campaign.id}
          rules={campaign.rules}
          canEdit={campaign.permissions.editSettings}
        />
      </section>
      <div>
        <h2 className="text-2xl font-semibold">{t('title')}</h2>
        <p className="mt-1 text-muted-foreground">{t('subtitle')}</p>
      </div>
      <ConditionList conditions={conditions} />
    </div>
  );
}
