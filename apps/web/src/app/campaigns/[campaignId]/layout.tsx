import type { ReactNode } from 'react';
import { asCampaignId } from '@dnd/domain';
import { getTranslations } from 'next-intl/server';
import { CampaignFrame } from '@/features/campaigns/components/CampaignFrame';
import { CampaignSidebar } from '@/features/campaigns/components/CampaignSidebar';
import { EditionBadge } from '@/features/campaigns/components/EditionBadge';
import { RoleBadge } from '@/features/campaigns/components/RoleBadge';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

export default async function CampaignLayout(props: {
  readonly children: ReactNode;
  readonly params: Promise<{ campaignId: string }>;
}) {
  const { campaignId } = await props.params;
  const [t, campaign, user] = await Promise.all([
    getTranslations('campaigns'),
    loadCampaignOverview(campaignId),
    requireUser(),
  ]);
  const navigation = await serverContainer().useCases.getCampaignNavigation.execute({
    actorId: user.id,
    campaignId: asCampaignId(campaign.id),
  });
  return (
    <CampaignFrame
      sidebar={
        <CampaignSidebar
          campaignId={campaign.id}
          gameMaster={campaign.viewerRole === 'gm'}
          ownCharacterIds={navigation.ownCharacterIds}
          combatLive={navigation.combatLive}
        />
      }
      header={
        <header className="mb-8">
          <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{t('eyebrow')}</p>
          <h1 className="mt-1 text-3xl font-semibold sm:text-4xl">{campaign.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <EditionBadge edition={campaign.edition} />
            <RoleBadge role={campaign.viewerRole} />
          </div>
        </header>
      }
    >
      {props.children}
    </CampaignFrame>
  );
}
