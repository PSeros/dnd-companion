import type { CampaignSummary } from '@dnd/application';
import { ChevronRight, Users } from 'lucide-react';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { EditionBadge } from './EditionBadge';
import { RoleBadge } from './RoleBadge';

export function CampaignCard({ campaign }: { readonly campaign: CampaignSummary }) {
  const t = useTranslations('campaigns');
  return (
    <Link
      href={`/campaigns/${campaign.id}`}
      className="group flex flex-col gap-4 rounded-xl border bg-card p-5 transition-colors hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-xl font-semibold">{campaign.name}</h2>
        <ChevronRight
          aria-hidden
          className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
        />
      </div>
      <div className="mt-auto flex flex-wrap items-center gap-2 text-sm">
        <EditionBadge edition={campaign.edition} />
        <RoleBadge role={campaign.role} />
        <span className="ml-auto flex items-center gap-1.5 text-muted-foreground">
          <Users aria-hidden className="size-4" />
          {t('memberCount', { count: campaign.memberCount })}
        </span>
      </div>
    </Link>
  );
}
