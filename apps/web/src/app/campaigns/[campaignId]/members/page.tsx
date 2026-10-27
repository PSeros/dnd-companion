import { asCampaignId } from '@dnd/domain';
import { getTranslations } from 'next-intl/server';
import { CreateInviteForm } from '@/features/campaigns/components/CreateInviteForm';
import { InviteList } from '@/features/campaigns/components/InviteList';
import { MemberList } from '@/features/campaigns/components/MemberList';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { serverContainer } from '@/server/compositionRoot';
import { publicBaseUrl } from '@/server/env';
import { requireUser } from '@/server/session';

export default async function CampaignMembersPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params;
  const [t, user, campaign] = await Promise.all([
    getTranslations('campaigns'),
    requireUser(),
    loadCampaignOverview(campaignId),
  ]);
  const invites = campaign.permissions.manageInvites
    ? await serverContainer().useCases.listInvites.execute({ actorId: user.id, campaignId: asCampaignId(campaign.id) })
    : [];
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">{t('members.title')}</h2>
        <MemberList overview={campaign} />
      </section>
      {campaign.permissions.manageInvites && (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-semibold">{t('invites.title')}</h2>
            <p className="text-sm text-muted-foreground">{t('invites.subtitle')}</p>
          </div>
          <CreateInviteForm campaignId={campaign.id} assignableRoles={campaign.assignableRoles} />
          <InviteList campaignId={campaign.id} invites={invites} baseUrl={publicBaseUrl()} />
        </section>
      )}
    </div>
  );
}
