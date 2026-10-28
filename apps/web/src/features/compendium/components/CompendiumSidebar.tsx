'use client';

import { useTranslations } from 'next-intl';
import { SectionNav } from '@/components/layout/SectionNav';
import { COMPENDIUM_NAVIGATION } from '../../navigation/navigation';

export function CompendiumSidebar() {
  const t = useTranslations('compendium');
  const items = COMPENDIUM_NAVIGATION.map((item) => ({
    key: item.key,
    href: item.segment === '' ? '/compendium' : `/compendium/${item.segment}`,
    label: item.segment === '' ? t('title') : t(`sections.${item.key}.title`),
    icon: item.icon,
    available: item.available,
    exact: item.segment === '',
  }));
  return <SectionNav label={t('title')} items={items} />;
}
