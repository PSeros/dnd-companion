import type { ItemSummary } from '@dnd/application';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { compendiumHref } from '../compendiumLinks';
import { costText, weightText } from '../presenters/itemLabels';
import { EntryBadges } from './EntryBadges';
import { itemTypeText } from './itemTypeText';

export function ItemRows({ items }: { readonly items: readonly ItemSummary[] }) {
  return items.map((item) => <ItemRow key={item.id} item={item} />);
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
