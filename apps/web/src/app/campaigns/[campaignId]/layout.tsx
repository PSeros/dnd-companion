import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { CampaignSidebar } from '@/features/campaigns/components/CampaignSidebar';
import { EditionBadge } from '@/features/campaigns/components/EditionBadge';
import { RoleBadge } from '@/features/campaigns/components/RoleBadge';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';

export default async function CampaignLayout(props: {
  readonly children: ReactNode;
  readonly params: Promise<{ campaignId: string }>;
}) {
  const { campaignId } = await props.params;
  const [t, campaign] = await Promise.all([getTranslations('campaigns'), loadCampaignOverview(campaignId)]);
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:gap-10 lg:py-10">
      <aside className="lg:w-56 lg:shrink-0">
        <div className="lg:sticky lg:top-24">
          <CampaignSidebar campaignId={campaign.id} />
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="mb-8">
          <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{t('eyebrow')}</p>
          <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">{campaign.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <EditionBadge edition={campaign.edition} />
            <RoleBadge role={campaign.viewerRole} />
          </div>
        </header>
        {props.children}
      </div>
    </div>
  );
}
