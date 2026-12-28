import type { HomebrewKind } from '@dnd/domain';
import { FlaskConical, Gem, type LucideIcon, PawPrint, Pencil, Share2, Sparkles, Wand } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { EditionBadge } from '../../campaigns/components/EditionBadge';
import type { HomebrewListItem } from '../presenters';

const KIND_ICONS: Readonly<Record<HomebrewKind, LucideIcon>> = {
  spell: Sparkles,
  feature: Wand,
  item: Gem,
  creature: PawPrint,
};

export function HomebrewList({ items }: { readonly items: readonly HomebrewListItem[] }) {
  const t = useTranslations('homebrew');
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed bg-card/50 px-6 py-14 text-center">
        <FlaskConical aria-hidden className="size-10 text-primary" />
        <h2 className="mt-4 text-xl font-semibold">{t('emptyTitle')}</h2>
        <p className="mt-2 max-w-md text-muted-foreground">{t('empty')}</p>
      </div>
    );
  }
  return (
    <ul className="divide-y rounded-xl border bg-card">
      {items.map((item) => {
        const Icon = KIND_ICONS[item.kind];
        return (
          <li key={item.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 sm:px-5">
            <Icon aria-hidden className="size-4 shrink-0 text-primary" />
            <div className="min-w-0 flex-1">
              <Link href={item.compendiumHref as Route} className="font-medium text-heading hover:text-buff-foreground">
                {item.name}
              </Link>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                {t(`kinds.${item.kind}`)}
                {item.sharedWith.length > 0 && (
                  <>
                    <Share2 aria-hidden className="ml-1 size-3" />
                    {item.sharedWith.join(', ')}
                  </>
                )}
              </p>
            </div>
            <EditionBadge edition={item.edition} />
            <Link
              href={`/homebrew/${item.id}` as Route}
              aria-label={t('editNamed', { name: item.name })}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              <Pencil aria-hidden className="size-4" />
              {t('edit')}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
