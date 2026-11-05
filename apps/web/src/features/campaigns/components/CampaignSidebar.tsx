'use client';

import { useTranslations } from 'next-intl';
import { SectionNav } from '@/components/layout/SectionNav';
import { campaignNavigation } from '../../navigation/navigation';

export function CampaignSidebar(props: {
  readonly campaignId: string;
  readonly gameMaster: boolean;
  readonly ownCharacterIds: readonly string[];
  readonly combatLive: boolean;
}) {
  const t = useTranslations('campaigns.nav');
  const items = campaignNavigation(props).map((entry) => ({
    key: entry.key,
    href: entry.href,
    label: t(entry.key),
    icon: entry.icon,
    available: entry.available,
    exact: entry.exact,
    badge: entry.live ? t('live') : null,
  }));
  return <SectionNav label={t('label')} items={items} />;
}
