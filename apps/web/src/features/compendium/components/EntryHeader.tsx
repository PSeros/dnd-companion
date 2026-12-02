import type { ContentSource, Edition } from '@dnd/domain';
import { ArrowLeft, type LucideIcon } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { EditionSwitch } from './EditionSwitch';
import { EntryBadges } from './EntryBadges';

/** Kopf einer Detailseite: zurück zur Übersicht, Art des Eintrags, Name und Wechsel der Fassung */
export function EntryHeader(props: {
  readonly backHref: string;
  readonly icon: LucideIcon;
  readonly subtitle: ReactNode;
  readonly name: string;
  readonly edition: Edition;
  readonly source: ContentSource;
  readonly editions: readonly Edition[];
  readonly hrefFor: (edition: Edition) => string;
}) {
  const t = useTranslations('compendium');
  const Icon = props.icon;
  return (
    <>
      <Link
        href={props.backHref as Route}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('back')}
      </Link>
      <header>
        <p className="flex items-center gap-2 text-sm text-buff-foreground">
          <Icon aria-hidden className="size-4" />
          {props.subtitle}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold sm:text-4xl">{props.name}</h1>
          <EntryBadges edition={props.edition} source={props.source} showEdition={false} />
        </div>
        <div className="mt-3">
          <EditionSwitch current={props.edition} editions={props.editions} hrefFor={props.hrefFor} />
        </div>
      </header>
    </>
  );
}
