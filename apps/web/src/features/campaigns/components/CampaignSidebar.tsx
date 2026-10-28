'use client';

import { useTranslations } from 'next-intl';
import { SectionNav } from '@/components/layout/SectionNav';
import { CAMPAIGN_NAVIGATION } from '../../navigation/navigation';

export function CampaignSidebar({ campaignId }: { readonly campaignId: string }) {
  const t = useTranslations('campaigns.nav');
  const base = `/campaigns/${campaignId}`;
  const items = CAMPAIGN_NAVIGATION.map((item) => ({
    key: item.key,
    href: item.segment === '' ? base : `${base}/${item.segment}`,
    label: t(item.key),
    icon: item.icon,
    available: item.available,
    exact: item.segment === '',
  }));
  return <SectionNav label={t('label')} items={items} />;
}
