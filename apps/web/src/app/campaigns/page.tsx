import type { Metadata } from 'next';
import { Plus } from 'lucide-react';
import Link from 'next/link';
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
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">{t('title')}</h1>
        <Button asChild>
          <Link href="/campaigns/new">
            <Plus aria-hidden />
            {t('new')}
          </Link>
        </Button>
      </div>
      {campaigns.length === 0 ? (
        <p className="mt-8 max-w-prose text-muted-foreground">{t('empty')}</p>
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
