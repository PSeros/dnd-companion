import { ArrowLeft, Eye, EyeOff, Pencil } from 'lucide-react';
import type { Metadata, Route } from 'next';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { campaignItemRows } from '@/features/campaigns/items/campaignItemRows';
import { campaignItemsHref } from '@/features/campaigns/items/campaignItemParams';
import { DeleteCampaignItemButton } from '@/features/campaigns/items/DeleteCampaignItemButton';
import { GiveItemDialog } from '@/features/campaigns/items/GiveItemDialog';
import { loadCampaignItem, loadCampaignItems } from '@/features/campaigns/items/loadCampaignItems';
import { loadGiveContext } from '@/features/campaigns/items/loadGiveContext';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { ItemPreview } from '@/features/items/editor/ItemPreview';

type Props = { readonly params: Promise<{ campaignId: string; itemId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { campaignId, itemId } = await params;
  return { title: (await loadCampaignItem(campaignId, itemId)).item.name };
}

export default async function CampaignItemPage({ params }: Props) {
  const { campaignId, itemId } = await params;
  const [campaign, list, view, t, tAll] = await Promise.all([
    loadCampaignOverview(campaignId),
    loadCampaignItems(campaignId),
    loadCampaignItem(campaignId, itemId),
    getTranslations('campaigns.items'),
    getTranslations(),
  ]);
  const give = list.managesItems ? await loadGiveContext(campaign.id, campaign.edition) : null;
  const [row] = campaignItemRows([view], campaign.id, tAll);
  const VisibilityIcon = view.visibility === 'public' ? Eye : EyeOff;
  return (
    <div className="max-w-2xl space-y-5">
      <Link
        href={campaignItemsHref(campaign.id) as Route}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('back')}
      </Link>
      <ItemPreview item={view.data} edition={campaign.edition} />
      {give !== null && row !== undefined && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-sm text-muted-foreground">
            <VisibilityIcon aria-hidden className="size-4" />
            {t(view.visibility)}
          </span>
          <GiveItemDialog
            campaignId={campaign.id}
            item={row}
            heroes={give.heroes}
            bases={give.bases}
            scrollSpells={give.scrollSpells}
          />
          <Button asChild variant="outline" size="sm">
            <Link href={`/campaigns/${campaign.id}/items/${view.id}/edit` as Route}>
              <Pencil aria-hidden />
              {t('edit')}
            </Link>
          </Button>
          <span className="ml-auto">
            <DeleteCampaignItemButton campaignId={campaign.id} itemId={view.id} />
          </span>
        </div>
      )}
    </div>
  );
}
