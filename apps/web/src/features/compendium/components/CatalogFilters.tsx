'use client';

import { type ContentPack, type ContentSource, type Edition, EDITIONS } from '@dnd/domain';
import { BookMarked, FlaskConical, Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { sourceChoiceOf, sourcesOf } from '../urlParams';
import { FilterChip } from './FilterChip';

const SEARCH_DEBOUNCE_MS = 250;

export function SearchField(props: {
  readonly initial: string;
  readonly onSearch: (query: string) => void;
  readonly label: string;
  readonly placeholder: string;
}) {
  const { initial, onSearch } = props;
  const [value, setValue] = useState(initial);
  const [lastInitial, setLastInitial] = useState(initial);
  const pending = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  if (initial !== lastInitial) {
    // URL wurde von außen geändert (z. B. „Filter zurücksetzen“) – Eingabe nachziehen.
    setLastInitial(initial);
    setValue(initial);
  }
  useEffect(() => {
    if (value === initial) {
      return undefined;
    }
    pending.current = setTimeout(() => onSearch(value), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(pending.current);
  }, [value, initial, onSearch]);
  // Wer das Feld verlässt (z. B. um einen Treffer anzuklicken), übernimmt die Suche sofort – sonst könnte die
  // verzögerte Suche danach die URL der neuen Seite überschreiben.
  const flush = () => {
    clearTimeout(pending.current);
    if (value !== initial) {
      onSearch(value);
    }
  };
  return (
    <div className="relative">
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onBlur={flush}
        placeholder={props.placeholder}
        aria-label={props.label}
        className="h-11 pl-9 text-base"
      />
    </div>
  );
}

export function FilterRow({ label, children }: { readonly label: string; readonly children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-4">
      <span className="w-28 shrink-0 pt-1.5 text-xs tracking-wider text-muted-foreground uppercase">{label}</span>
      <div className="flex flex-1 flex-wrap items-center gap-1.5">{children}</div>
    </div>
  );
}

interface ScopeFilter {
  readonly edition?: Edition;
  readonly sources?: readonly ContentSource[];
}

/** Regelversion (nur im globalen Kompendium) und Quelle – gemeinsam für alle Kataloge */
export function ScopeFilterRow<F extends ScopeFilter>(props: {
  readonly filter: F;
  readonly showEdition: boolean;
  /** Inhaltspakete der Instanz, je eines wählbar wie Homebrew */
  readonly packs: readonly ContentPack[];
  readonly onChange: (filter: F) => void;
}) {
  const t = useTranslations();
  const { filter, onChange } = props;
  const choice = sourceChoiceOf(filter.sources);
  const homebrewOnly = choice === 'homebrew';
  return (
    <FilterRow label={t('compendium.filters.scope')}>
      {props.showEdition &&
        EDITIONS.map((edition) => (
          <FilterChip
            key={edition}
            pressed={filter.edition === edition}
            onToggle={() => onChange({ ...filter, edition: filter.edition === edition ? undefined : edition })}
          >
            {t(`editions.${edition}`)}
          </FilterChip>
        ))}
      <FilterChip
        pressed={homebrewOnly}
        onToggle={() => onChange({ ...filter, sources: sourcesOf(homebrewOnly ? undefined : 'homebrew') })}
      >
        <FlaskConical aria-hidden />
        {t('compendium.sources.homebrew')}
      </FilterChip>
      {props.packs.map((pack) => (
        <FilterChip
          key={pack.id}
          pressed={choice === pack.source}
          onToggle={() => onChange({ ...filter, sources: sourcesOf(choice === pack.source ? undefined : pack.source) })}
        >
          <BookMarked aria-hidden />
          {pack.name}
        </FilterChip>
      ))}
    </FilterRow>
  );
}
