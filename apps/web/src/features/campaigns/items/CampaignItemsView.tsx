'use client';

import { matchesSearch } from '@dnd/domain';
import { Eye, EyeOff } from 'lucide-react';
import type { Route } from 'next';
import { Link } from '@/components/link/Link';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { BaseOption, ScrollSpellOption } from '../../characters/inventory/itemOptions';
import type { CampaignItemRow, HeroOption } from './campaignItemRows';
import { GiveItemDialog } from './GiveItemDialog';

const SHOWN = 60;
const CHIP = cn(
  'inline-flex min-h-8 items-center rounded-full border px-3 text-sm text-muted-foreground',
  'aria-pressed:border-buff-border aria-pressed:bg-secondary aria-pressed:text-secondary-foreground',
);

/** Die Spielleitung wechselt zwischen eigenen Gegenständen und der ganzen Schatzkammer und gibt von beiden. */
export function CampaignItemsView(props: {
  readonly campaignId: string;
  readonly own: readonly CampaignItemRow[];
  /** Nur für die Spielleitung; sonst leer */
  readonly treasury: readonly CampaignItemRow[];
  readonly heroes: readonly HeroOption[];
  readonly bases: readonly BaseOption[];
  readonly scrollSpells: readonly ScrollSpellOption[];
  readonly managesItems: boolean;
}) {
  const t = useTranslations('campaigns.items');
  const [source, setSource] = useState<'own' | 'treasury'>('own');
  const [query, setQuery] = useState('');
  const rows = (source === 'own' ? props.own : props.treasury).filter(
    (row) => query.trim() === '' || matchesSearch(row.name, query),
  );
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {props.managesItems && (
          <div role="group" aria-label={t('title')} className="flex gap-1.5">
            <button type="button" aria-pressed={source === 'own'} onClick={() => setSource('own')} className={CHIP}>
              {t('own', { count: props.own.length })}
            </button>
            <button
              type="button"
              aria-pressed={source === 'treasury'}
              onClick={() => setSource('treasury')}
              className={CHIP}
            >
              {t('treasury')}
            </button>
          </div>
        )}
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('search')}
          aria-label={t('searchLabel')}
          className="ml-auto h-9 w-full sm:w-64"
        />
      </div>
      {rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed p-8 text-center text-muted-foreground">
          {query.trim() === '' ? t('empty') : t('noResults')}
        </p>
      ) : (
        <ul aria-label={t('title')} className="divide-y overflow-hidden rounded-2xl border bg-card">
          {rows.slice(0, SHOWN).map((row) => (
            <li key={row.id} className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
              {row.visibility !== null && <VisibilityIcon visibility={row.visibility} />}
              <Link href={row.href as Route} className="min-w-0 flex-1">
                <span className="block font-medium text-heading hover:text-buff-foreground">{row.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{row.detail}</span>
              </Link>
              <span
                className={cn(
                  'hidden rounded-md border px-2 py-0.5 text-xs sm:inline',
                  row.magic ? 'border-buff-border text-buff-foreground' : 'text-muted-foreground',
                )}
              >
                {row.rarity}
              </span>
              <span className="w-20 shrink-0 text-right text-sm tabular-nums">{row.price ?? '—'}</span>
              {props.managesItems && (
                <GiveItemDialog
                  campaignId={props.campaignId}
                  item={row}
                  heroes={props.heroes}
                  bases={props.bases}
                  scrollSpells={props.scrollSpells}
                />
              )}
            </li>
          ))}
        </ul>
      )}
      {rows.length > SHOWN && (
        <p className="text-xs text-muted-foreground">{t('more', { count: rows.length - SHOWN })}</p>
      )}
    </div>
  );
}

function VisibilityIcon({ visibility }: { readonly visibility: 'public' | 'secret' }) {
  const t = useTranslations('campaigns.items');
  return visibility === 'public' ? (
    <Eye role="img" aria-label={t('public')} className="size-4 shrink-0 text-buff-foreground" />
  ) : (
    <EyeOff role="img" aria-label={t('secret')} className="size-4 shrink-0 text-muted-foreground" />
  );
}
