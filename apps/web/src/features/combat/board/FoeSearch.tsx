'use client';

import type { FoeOption } from '@dnd/application';
import { challengeRatingText } from '@dnd/domain';
import { Plus, Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { searchFoesAction } from '../actions';
import { iconButton } from '../controlStyles';

const SEARCH_DELAY_MS = 200;

/** Die Suche läuft auf dem Server, damit nicht bei jedem Neuladen das ganze Bestiarium mitkommt. */
export function FoeSearch(props: {
  readonly campaignId: string;
  readonly disabled: boolean;
  readonly onPick: (option: FoeOption) => void;
}) {
  const t = useTranslations('combat.search');
  const [query, setQuery] = useState('');
  const [options, setOptions] = useState<readonly FoeOption[]>([]);
  const { campaignId } = props;
  useEffect(() => {
    let current = true;
    const timer = setTimeout(async () => {
      const found = await searchFoesAction(campaignId, query);
      if (current) {
        setOptions(found);
      }
    }, SEARCH_DELAY_MS);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [campaignId, query]);
  return (
    <div className="flex min-h-0 flex-col gap-2.5">
      <label className="flex h-11 shrink-0 items-center gap-2 rounded-lg border border-input bg-background px-3 text-muted-foreground transition-colors focus-within:border-primary hover:border-primary/50">
        <Search aria-hidden className="size-4.5 shrink-0" />
        <input
          type="search"
          aria-label={t('label')}
          placeholder={t('placeholder')}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-w-0 flex-1 bg-transparent text-foreground outline-none"
        />
      </label>
      <ul aria-label={t('results')} className="flex min-h-0 flex-col gap-1.5 overflow-y-auto">
        {options.map((option) => (
          <li key={option.id} className="flex items-center gap-2.5 rounded-lg bg-muted py-1.5 pr-1.5 pl-3">
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold text-heading">{option.name}</span>
              <span className="block truncate text-xs text-muted-foreground">
                {t('line', {
                  challenge: challengeRatingText(option.challengeRating),
                  armorClass: option.armorClass,
                  hitPoints: option.hitPoints,
                })}
              </span>
            </span>
            <button
              type="button"
              disabled={props.disabled}
              aria-label={t('add', { name: option.name })}
              onClick={() => props.onPick(option)}
              className={iconButton('buff')}
            >
              <Plus aria-hidden className="size-4.5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
