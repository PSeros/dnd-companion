import type { Route } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import { SHEET_PARAM, SHEET_TABS, type SheetTab } from './sheetPresenter';

/** Reiter als Links: Jeder Bereich hat eine eigene Adresse und lädt ohne eigenes JavaScript. */
export function SheetTabs(props: {
  readonly characterId: string;
  readonly tabs: readonly SheetTab[];
  readonly current: SheetTab;
}) {
  const { characterId, current } = props;
  const t = useTranslations('characters.sheet.tabs');
  return (
    <nav aria-label={t('label')} className="-mx-4 flex gap-1 overflow-x-auto border-b px-4 sm:mx-0 sm:px-0">
      {props.tabs.map((tab) => (
        <Link
          key={tab}
          href={`/characters/${characterId}?${SHEET_PARAM.tab}=${SHEET_TABS[tab]}` as Route}
          aria-current={tab === current ? 'page' : undefined}
          scroll={false}
          className={cn(
            '-mb-px border-b-2 px-4 py-3 text-sm whitespace-nowrap transition-colors',
            tab === current
              ? 'border-primary text-buff-foreground'
              : 'border-transparent text-muted-foreground hover:text-foreground',
          )}
        >
          {t(tab)}
        </Link>
      ))}
    </nav>
  );
}
