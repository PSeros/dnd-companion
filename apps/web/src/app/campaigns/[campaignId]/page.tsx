import { UserPlus } from 'lucide-react';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RoleBadge } from '@/features/campaigns/components/RoleBadge';
import { loadCampaignOverview } from '@/features/campaigns/loadCampaignOverview';

export default async function CampaignDashboardPage({ params }: { readonly params: Promise<{ campaignId: string }> }) {
  const { campaignId } = await params;
  const [t, campaign] = await Promise.all([getTranslations(), loadCampaignOverview(campaignId)]);
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="lg:col-span-2">
        <p className="max-w-prose whitespace-pre-line text-muted-foreground">
          {campaign.description === '' ? t('campaigns.overview.noDescription') : campaign.description}
        </p>
      </section>
      <Card>
        <CardHeader>
          <CardTitle>
            <h2 className="text-lg">{t('campaigns.overview.group')}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <ul className="space-y-2">
            {campaign.members.map((member) => (
              <li key={member.userId} className="flex items-center justify-between gap-2">
                <span className="truncate">{member.displayName ?? t('campaigns.members.unknownUser')}</span>
                <RoleBadge role={member.role} />
              </li>
            ))}
          </ul>
          {campaign.permissions.manageInvites && (
            <Button asChild variant="outline" size="sm" className="w-full">
              <Link href={`/campaigns/${campaign.id}/members`}>
                <UserPlus aria-hidden />
                {t('campaigns.overview.invite')}
              </Link>
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
