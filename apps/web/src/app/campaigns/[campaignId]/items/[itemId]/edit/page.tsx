import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { saveCampaignItemAction } from '@/features/campaigns/items/actions';
import { campaignItemHref } from '@/features/campaigns/items/campaignItemParams';
import { loadCampaignItem, loadCampaignItems } from '@/features/campaigns/items/loadCampaignItems';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { loadNameOptions } from '@/features/homebrew/mechanics/loadMechanicsOptions';
import { ItemEditor } from '@/features/items/editor/ItemEditor';
import { loadItemTemplates } from '@/features/items/loadItemTemplates';

type Props = { readonly params: Promise<{ campaignId: string; itemId: string }> };

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTranslations('itemEditor'))('editTitle') };
}

export default async function EditCampaignItemPage({ params }: Props) {
  const { campaignId, itemId } = await params;
  const [campaign, list, view, t] = await Promise.all([
    loadCampaignOverview(campaignId),
    loadCampaignItems(campaignId),
    loadCampaignItem(campaignId, itemId),
    getTranslations('campaigns.items'),
  ]);
  if (!list.managesItems) {
    notFound();
  }
  return (
    <ItemEditor
      eyebrow={t('title')}
      initial={view.data}
      edition={campaign.edition}
      templates={await loadItemTemplates(campaign.edition)}
      options={await loadNameOptions(campaign.edition)}
      copies
      cancelHref={campaignItemHref(campaign.id, view.id)}
      visibility={view.visibility}
      save={saveCampaignItemAction.bind(null, campaign.id, view.id)}
    />
  );
}
