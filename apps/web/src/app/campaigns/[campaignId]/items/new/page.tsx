import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { saveCampaignItemAction } from '@/features/campaigns/items/actions';
import { campaignItemsHref } from '@/features/campaigns/items/campaignItemParams';
import { loadCampaignItems } from '@/features/campaigns/items/loadCampaignItems';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { loadNameOptions } from '@/features/homebrew/mechanics/loadMechanicsOptions';
import { ItemEditor } from '@/features/items/editor/ItemEditor';
import { loadItemTemplates } from '@/features/items/loadItemTemplates';

type Props = { readonly params: Promise<{ campaignId: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('itemEditor'))('newTitle') };
}

export default async function NewCampaignItemPage({ params }: Props) {
  const { campaignId } = await params;
  const [campaign, list, t] = await Promise.all([
    loadCampaignOverview(campaignId),
    loadCampaignItems(campaignId),
    getTranslations('campaigns.items'),
  ]);
  if (!list.managesItems) {
    notFound();
  }
  return (
    <ItemEditor
      eyebrow={t('title')}
      initial={null}
      edition={campaign.edition}
      templates={await loadItemTemplates(campaign.edition)}
      options={await loadNameOptions(campaign.edition)}
      copies
      cancelHref={campaignItemsHref(campaign.id)}
      visibility="secret"
      save={saveCampaignItemAction.bind(null, campaign.id, null)}
    />
  );
}
