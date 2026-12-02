import { SearchX } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ContentSource, Edition } from '@dnd/domain';
import { EntryBadges } from './EntryBadges';

export interface EntryCard {
  readonly id: string;
  readonly href: string;
  readonly name: string;
  readonly edition: Edition;
  readonly source: ContentSource;
  /** Kurze Angaben unter dem Namen, z. B. „W12 · Stärke“ */
  readonly details: ReactNode;
}

/** Kacheln für Kataloge mit wenigen Einträgen (Klassen, Völker, Hintergründe) */
export function EntryCardGrid({ cards, label }: { readonly cards: readonly EntryCard[]; readonly label: string }) {
  const t = useTranslations('characterOptions');
  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed bg-card/50 px-6 py-12 text-center">
        <SearchX aria-hidden className="size-9 text-primary" />
        <p className="mt-3 text-muted-foreground">{t('editionEmpty')}</p>
      </div>
    );
  }
  return (
    <ul aria-label={label} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => (
        <li key={card.id}>
          <Link
            href={card.href as Route}
            className="flex h-full flex-col rounded-xl border bg-card p-5 transition-colors hover:border-primary/50"
          >
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-display text-lg font-semibold text-heading">{card.name}</span>
              <EntryBadges edition={card.edition} source={card.source} showEdition={false} />
            </span>
            <span className="mt-1.5 text-sm text-muted-foreground">{card.details}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
