import { getTranslations } from 'next-intl/server';
import { HeroGallery } from '@/features/campaigns/heroes/HeroGallery';
import { PassTimeDialog } from '@/features/campaigns/heroes/PassTimeDialog';
import { LiveTopics } from '@/features/combat/live/LiveTopics';
import { loadCampaignHeroes } from '@/features/campaigns/loadCampaignHeroes';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';

export default async function CampaignHeroesPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params;
  const [t, campaign, heroes] = await Promise.all([
    getTranslations('campaigns.heroes'),
    loadCampaignOverview(campaignId),
    loadCampaignHeroes(campaignId),
  ]);
  return (
    <section aria-labelledby="heroes-title" className="space-y-5">
      <LiveTopics interests={['heroes']} />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="heroes-title" className="font-display text-2xl font-semibold">
          {t('title')}
        </h2>
        {heroes.seesSheets && <p className="text-sm text-muted-foreground">{t('introGm')}</p>}
        {heroes.tracksTime && <PassTimeDialog campaignId={campaign.id} />}
      </div>
      <HeroGallery campaignId={campaign.id} edition={campaign.edition} heroes={heroes} />
    </section>
  );
}
