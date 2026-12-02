import type { Edition } from '@dnd/domain';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

/** Wechsel zwischen den Fassungen eines Eintrags, wenn es ihn in beiden Regelversionen gibt. */
export function EditionSwitch(props: {
  readonly current: Edition;
  readonly editions: readonly Edition[];
  readonly hrefFor: (edition: Edition) => string;
}) {
  const t = useTranslations();
  if (props.editions.length < 2) {
    return null;
  }
  return (
    <nav aria-label={t('compendium.editionSwitch')} className="inline-flex rounded-lg border bg-card p-0.5 text-sm">
      {props.editions.map((edition) => (
        <Link
          key={edition}
          href={props.hrefFor(edition) as Route}
          aria-current={edition === props.current ? 'page' : undefined}
          className={cn(
            'rounded-md px-3 py-1 text-muted-foreground transition-colors hover:text-foreground',
            edition === props.current && 'bg-secondary text-secondary-foreground',
          )}
        >
          {t(`editions.${edition}`)}
        </Link>
      ))}
    </nav>
  );
}
