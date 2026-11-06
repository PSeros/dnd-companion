'use client';

import { useTranslations } from 'next-intl';
import { SectionNav } from '@/components/layout/SectionNav';
import { ADMIN_NAVIGATION } from '../../navigation/navigation';

export function AdminSidebar() {
  const t = useTranslations('admin');
  const items = ADMIN_NAVIGATION.map((item) => ({
    key: item.key,
    href: item.segment === '' ? '/admin' : `/admin/${item.segment}`,
    label: t(`sections.${item.key}`),
    icon: item.icon,
    available: item.available,
    exact: item.segment === '',
  }));
  return <SectionNav label={t('title')} items={items} />;
}
