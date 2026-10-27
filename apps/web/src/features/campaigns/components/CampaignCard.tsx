import type { CampaignSummary } from '@dnd/application';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EditionBadge } from './EditionBadge';
import { RoleBadge } from './RoleBadge';

export function CampaignCard({ campaign }: { readonly campaign: CampaignSummary }) {
  const t = useTranslations('campaigns');
  return (
    <Link href={`/campaigns/${campaign.id}`} className="group rounded-xl focus-visible:outline-2">
      <Card className="h-full transition-colors group-hover:border-primary/50">
        <CardHeader>
          <CardTitle>
            <h2 className="text-xl">{campaign.name}</h2>
          </CardTitle>
          <CardDescription className="flex flex-wrap items-center gap-2">
            <EditionBadge edition={campaign.edition} />
            <RoleBadge role={campaign.role} />
            <span>{t('memberCount', { count: campaign.memberCount })}</span>
          </CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
