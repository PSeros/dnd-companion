import type { WikiPageSummary } from '@dnd/application';
import type { Route } from 'next';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { wikiPageHref } from '../wikiParams';

const LINK_STYLE = 'min-w-0 truncate text-primary underline decoration-dotted underline-offset-4 hover:text-heading';

export function Backlinks(props: { readonly campaignId: string; readonly pages: readonly WikiPageSummary[] }) {
  const t = useTranslations();
  if (props.pages.length === 0) {
    return null;
  }
  return (
    <section aria-label={t('wiki.backlinks')} className="flex flex-col gap-2 border-t pt-3">
      <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{t('wiki.backlinks')}</h2>
      <ul className="flex flex-col gap-1">
        {props.pages.map((page) => (
          <li key={page.id} className="flex items-baseline justify-between gap-2 text-sm">
            <Link href={wikiPageHref(props.campaignId, page.id) as Route} className={LINK_STYLE}>
              {page.title}
            </Link>
            <span className="shrink-0 text-xs text-muted-foreground">{page.type}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
