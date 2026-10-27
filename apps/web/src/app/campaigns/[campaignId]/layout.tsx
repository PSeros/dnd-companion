import type { ReactNode } from 'react';
import { CampaignNav } from '@/features/campaigns/components/CampaignNav';
import { EditionBadge } from '@/features/campaigns/components/EditionBadge';
import { RoleBadge } from '@/features/campaigns/components/RoleBadge';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';

export default async function CampaignLayout(props: {
  readonly children: ReactNode;
  readonly params: Promise<{ campaignId: string }>;
}) {
  const { campaignId } = await props.params;
  const campaign = await loadCampaignOverview(campaignId);
  return (
    <div>
      <div className="border-b bg-card/40">
        <div className="mx-auto max-w-6xl px-4 pt-6">
          <h1 className="text-3xl font-semibold">{campaign.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <EditionBadge edition={campaign.edition} />
            <RoleBadge role={campaign.viewerRole} />
          </div>
          <div className="mt-4">
            <CampaignNav campaignId={campaign.id} />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-8">{props.children}</div>
    </div>
  );
}
