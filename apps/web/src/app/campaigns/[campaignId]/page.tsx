import { ScrollText, UserPlus, Users } from 'lucide-react';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { MemberAvatar } from '@/features/campaigns/components/MemberAvatar';
import { RoleIcon } from '@/features/campaigns/components/RoleBadge';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';

export default async function CampaignDashboardPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params;
  const [t, campaign] = await Promise.all([getTranslations(), loadCampaignOverview(campaignId)]);
  return (
    <div className="flex flex-col gap-6 xl:flex-row">
      <section className="min-w-0 flex-1 rounded-xl border bg-card p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <ScrollText aria-hidden className="size-5 text-primary" />
          {t('campaigns.overview.about')}
        </h2>
        <p className="mt-3 max-w-prose whitespace-pre-line text-foreground/85">
          {campaign.description === '' ? t('campaigns.overview.noDescription') : campaign.description}
        </p>
      </section>
      <section className="rounded-xl border bg-card p-5 sm:p-6 xl:w-80">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Users aria-hidden className="size-5 text-primary" />
          {t('campaigns.overview.group')}
        </h2>
        <ul className="mt-4 space-y-3">
          {campaign.members.map((member) => {
            const name = member.displayName ?? t('campaigns.members.unknownUser');
            return (
              <li key={member.userId} className="flex items-center gap-3">
                <MemberAvatar name={name} className="size-8" />
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <RoleIcon role={member.role} className="size-3.5" />
                  {t(`roles.${member.role}`)}
                </span>
              </li>
            );
          })}
        </ul>
        {campaign.permissions.manageInvites && (
          <div className="mt-5 border-t pt-4">
            <p className="text-sm text-muted-foreground">{t('campaigns.overview.inviteHint')}</p>
            <Button asChild size="sm" className="mt-3 w-full">
              <Link href={`/campaigns/${campaign.id}/members`}>
                <UserPlus aria-hidden />
                {t('campaigns.overview.invite')}
              </Link>
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
