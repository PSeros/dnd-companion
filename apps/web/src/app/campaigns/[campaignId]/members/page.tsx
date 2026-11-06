import { asCampaignId } from '@dnd/domain';
import { Link2, Users } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { createInviteAction, revokeInviteAction } from '@/features/campaigns/actions';
import { MemberList } from '@/features/campaigns/components/MemberList';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';
import { CreateInviteForm } from '@/features/shared/invites/CreateInviteForm';
import { InviteList } from '@/features/shared/invites/InviteList';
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
        <h2 className="flex items-center gap-2 text-xl font-semibold">
          <Users aria-hidden className="size-5 text-primary" />
          {t('members.title')}
        </h2>
        <MemberList overview={campaign} />
      </section>
      {campaign.permissions.manageInvites && (
        <section className="space-y-4">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              <Link2 aria-hidden className="size-5 text-primary" />
              {t('invites.title')}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{t('invites.subtitle')}</p>
          </div>
          <div className="rounded-xl border bg-card p-5 sm:p-6">
            <CreateInviteForm action={createInviteAction.bind(null, campaign.id)} />
          </div>
          <InviteList
            invites={invites}
            urlFor={(invite) => `${publicBaseUrl()}/invite/${invite.token}`}
            revokeActionFor={(invite) =>
              revokeInviteAction.bind(null, { campaignId: campaign.id, token: invite.token })
            }
          />
        </section>
      )}
    </div>
  );
}
