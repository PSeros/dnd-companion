import { Plus } from 'lucide-react';
import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { campaignItemRows } from '@/features/campaigns/items/campaignItemRows';
import { CampaignItemsView } from '@/features/campaigns/items/CampaignItemsView';
import { loadCampaignItems } from '@/features/campaigns/items/loadCampaignItems';
import { loadGiveContext } from '@/features/campaigns/items/loadGiveContext';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';

type Props = { readonly params: Promise<{ campaignId: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('campaigns.items'))('title') };
}

/** Mitspieler sehen die öffentlichen Gegenstände mit Preis; die Spielleitung legt an und gibt. */
export default async function CampaignItemsPage({ params }: Props) {
  const { campaignId } = await params;
  const [campaign, list, t, tAll] = await Promise.all([
    loadCampaignOverview(campaignId),
    loadCampaignItems(campaignId),
    getTranslations('campaigns.items'),
    getTranslations(),
  ]);
  const give = list.managesItems
    ? await loadGiveContext(campaign.id, campaign.edition)
    : { treasury: [], heroes: [], bases: [], scrollSpells: [] };
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl font-semibold">{t('title')}</h2>
        {list.managesItems && (
          <Button asChild>
            <Link href={`/campaigns/${campaign.id}/items/new` as Route}>
              <Plus aria-hidden />
              {t('new')}
            </Link>
          </Button>
        )}
      </div>
      <CampaignItemsView
        campaignId={campaign.id}
        own={campaignItemRows(list.items, campaign.id, tAll)}
        treasury={give.treasury}
        heroes={give.heroes}
        bases={give.bases}
        scrollSpells={give.scrollSpells}
        managesItems={list.managesItems}
      />
    </div>
  );
}
