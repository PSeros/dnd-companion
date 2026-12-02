import type { ItemSummary } from '@dnd/application';
import { SearchX } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { compendiumHref } from '../compendiumLinks';
import { costText, weightText } from '../presenters/itemLabels';
import { EntryBadges } from './EntryBadges';
import { itemTypeText } from './itemTypeText';

/** Die Treffer der Schatzkammer: Name mit Art und Seltenheit, rechts Kosten und Gewicht */
export function ItemResultList({ items }: { readonly items: readonly ItemSummary[] }) {
  const t = useTranslations('items');
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed bg-card/50 px-6 py-12 text-center">
        <SearchX aria-hidden className="size-9 text-primary" />
        <p className="mt-3 text-muted-foreground">{t('empty')}</p>
      </div>
    );
  }
  return (
    <section aria-label={t('title')}>
      <p className="mb-3 text-sm text-muted-foreground" role="status">
        {t('count', { count: items.length })}
      </p>
      <ul className="divide-y rounded-xl border bg-card">
        {items.map((item) => (
          <ItemRow key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}

function ItemRow({ item }: { readonly item: ItemSummary }) {
  const t = useTranslations();
  const href = compendiumHref({ kind: 'item', slug: item.slug, edition: item.edition });
  return (
    <li className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[minmax(0,2fr)_6rem_5rem] sm:px-5">
      <div className="min-w-0">
        <span className="flex flex-wrap items-center gap-x-2">
          <Link
            href={href as Route}
            className="font-medium text-heading underline decoration-border decoration-dotted underline-offset-4 hover:text-buff-foreground hover:decoration-primary"
          >
            {item.name}
          </Link>
          <EntryBadges edition={item.edition} source={item.source} showEdition />
        </span>
        <p className="truncate text-xs text-muted-foreground">{itemTypeText(item, t)}</p>
      </div>
      <span className="justify-self-end text-sm text-muted-foreground tabular-nums sm:justify-self-start">
        {item.cost === null ? '–' : costText(item.cost)}
      </span>
      <span className="hidden text-sm text-muted-foreground tabular-nums sm:block">
        {item.weight === null ? '–' : weightText(item.weight * item.bundle)}
      </span>
    </li>
  );
}
