'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export function CampaignNav({ campaignId }: { readonly campaignId: string }) {
  const t = useTranslations('campaigns.nav');
  const pathname = usePathname();
  const items = [
    { href: `/campaigns/${campaignId}`, label: t('overview') },
    { href: `/campaigns/${campaignId}/members`, label: t('members') },
  ] as const;
  return (
    <nav className="-mb-px flex gap-1 overflow-x-auto" aria-label="Abenteuer">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={pathname === item.href ? 'page' : undefined}
          className={cn(
            'border-b-2 border-transparent px-3 py-2 text-sm whitespace-nowrap text-muted-foreground hover:text-foreground',
            'aria-[current=page]:border-primary aria-[current=page]:font-medium aria-[current=page]:text-foreground',
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
