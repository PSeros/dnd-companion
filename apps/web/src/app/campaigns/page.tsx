import type { Metadata } from 'next';
import { Map, Plus } from 'lucide-react';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { CampaignCard } from '@/features/campaigns/components/CampaignCard';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

export const metadata: Metadata = { title: 'Abenteuer' };

export default async function CampaignsPage() {
  const user = await requireUser();
  const [t, campaigns] = await Promise.all([
    getTranslations('campaigns'),
    serverContainer().useCases.listMyCampaigns.execute({ actorId: user.id }),
  ]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h1>
          <p className="mt-2 text-muted-foreground">{t('subtitle')}</p>
        </div>
        <Button asChild>
          <Link href="/campaigns/new">
            <Plus aria-hidden />
            {t('new')}
          </Link>
        </Button>
      </div>
      {campaigns.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-xl border border-dashed bg-card/50 px-6 py-14 text-center">
          <Map aria-hidden className="size-10 text-primary" />
          <h2 className="mt-4 text-xl font-semibold">{t('emptyTitle')}</h2>
          <p className="mt-2 max-w-md text-muted-foreground">{t('empty')}</p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      )}
    </div>
  );
}
