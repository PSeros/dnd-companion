'use client';

import type { LucideIcon } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export interface SectionNavItem {
  readonly key: string;
  readonly href: string;
  readonly label: string;
  readonly icon: LucideIcon;
  readonly available: boolean;
  /** true = nur exakt diese URL ist aktiv (z. B. Übersichtsseiten) */
  readonly exact?: boolean;
  /** Kurzer Hinweis hinter dem Namen, etwa „live“ */
  readonly badge?: string | null;
}

const ITEM_CLASSES =
  'flex shrink-0 items-center gap-3 rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors lg:shrink';

/** Icon-Seitenleiste (Desktop) bzw. horizontale Leiste (Mobil); geplante Bereiche nur auf großen Bildschirmen. */
export function SectionNav({ label, items }: { readonly label: string; readonly items: readonly SectionNavItem[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:px-0">
      {items.map((item) =>
        item.available ? (
          <NavLink key={item.key} item={item} active={isActive(pathname, item)} />
        ) : (
          <PlannedItem key={item.key} item={item} />
        ),
      )}
    </nav>
  );
}

function NavLink({ item, active }: { readonly item: SectionNavItem; readonly active: boolean }) {
  const Icon = item.icon;
  return (
    <Link
      // Nur verfügbare Bereiche werden verlinkt – deren Routen existieren.
      href={item.href as Route}
      aria-current={active ? 'page' : undefined}
      className={cn(
        ITEM_CLASSES,
        'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
        'aria-[current=page]:bg-secondary aria-[current=page]:font-medium aria-[current=page]:text-heading',
      )}
    >
      <Icon aria-hidden className={cn('size-4', active && 'text-primary')} />
      {item.label}
      {item.badge && (
        <span className="ml-auto rounded bg-primary px-1.5 text-[10px] font-bold text-primary-foreground">
          {item.badge}
        </span>
      )}
    </Link>
  );
}

function PlannedItem({ item }: { readonly item: SectionNavItem }) {
  const t = useTranslations('nav');
  const Icon = item.icon;
  return (
    <span aria-disabled="true" className={cn(ITEM_CLASSES, 'hidden cursor-default text-muted-foreground/50 lg:flex')}>
      <Icon aria-hidden className="size-4" />
      {item.label}
      <span className="ml-auto rounded-full border border-border px-1.5 text-[10px] tracking-wide uppercase">
        {t('soon')}
      </span>
    </span>
  );
}

function isActive(pathname: string, item: SectionNavItem): boolean {
  return item.exact === true ? pathname === item.href : pathname.startsWith(item.href);
}
