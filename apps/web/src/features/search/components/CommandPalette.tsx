'use client';

import type { CompendiumHit, CompendiumHitKind, ContentHit, ContentHitKind } from '@dnd/application';
import {
  Activity,
  BookOpen,
  ChevronsDown,
  Compass,
  FlaskConical,
  Gem,
  type LucideIcon,
  Map,
  NotebookPen,
  PersonStanding,
  ScrollText,
  Search,
  Shield,
  Skull,
  Sparkles,
  Wand,
} from 'lucide-react';
import type { Route } from 'next';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import {
  CAMPAIGN_PARAM,
  campaignIdFromPath,
  contentHitHref,
  EMPTY_RESULTS,
  type GroupLimits,
  hitHref,
  MORE_PARAM,
  MORE_PER_CLICK,
  moreParamOf,
  type SearchResults,
} from '../searchResults';

const DEBOUNCE_MS = 150;

/** Globale Schnellsuche (Strg/⌘ + K) über Abenteuer, deren Wiki, Sessions und Notizen und das Kompendium. */
export function CommandPalette() {
  const t = useTranslations('commandPalette');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [limits, setLimits] = useState<GroupLimits>({});
  const [selected, setSelected] = useState('');
  const campaignId = campaignIdFromPath(usePathname());
  const results = useSearchResults({ query, campaignId, more: moreParamOf(limits) });
  const router = useRouter();
  useShortcut(() => setOpen((isOpen) => !isOpen));

  const search = (text: string) => {
    setQuery(text);
    setLimits({});
  };
  const go = (href: string) => {
    setOpen(false);
    search('');
    router.push(href as Route);
  };
  /** Die Auswahl bleibt auf dem letzten Treffer der Gruppe, statt nach oben zu springen; die neuen folgen darunter. */
  const showMore = (more: { readonly kind: CompendiumHitKind; readonly shown: number; readonly last: string }) => {
    setLimits({ ...limits, [more.kind]: more.shown + MORE_PER_CLICK });
    setSelected(more.last);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-9 items-center gap-2 rounded-lg border bg-card px-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:px-3"
      >
        <Search aria-hidden className="size-4" />
        <span className="sr-only sm:not-sr-only">{t('open')}</span>
        <kbd className="hidden rounded border border-input px-1.5 font-sans text-[11px] lg:inline">Strg K</kbd>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0 sm:max-w-xl" showCloseButton={false}>
          <DialogTitle className="sr-only">{t('open')}</DialogTitle>
          <DialogDescription className="sr-only">{t('hint')}</DialogDescription>
          <Command
            shouldFilter={false}
            value={selected}
            onValueChange={setSelected}
            className="[&_[cmdk-group-heading]]:text-muted-foreground"
          >
            <CommandInput value={query} onValueChange={search} placeholder={t('placeholder')} />
            <CommandList className="max-h-96">
              <CommandEmpty>{query.trim() === '' ? t('hint') : t('empty')}</CommandEmpty>
              <ResultGroups results={results} query={query} campaignId={campaignId} onSelect={go} onMore={showMore} />
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}

const CONTENT_GROUPS: readonly { kind: ContentHitKind; heading: string; icon: LucideIcon }[] = [
  { kind: 'wikiPage', heading: 'wiki', icon: BookOpen },
  { kind: 'session', heading: 'sessions', icon: ScrollText },
  { kind: 'note', heading: 'notes', icon: NotebookPen },
];

const HIT_GROUPS: readonly { kind: CompendiumHitKind; heading: string; icon: LucideIcon }[] = [
  { kind: 'spell', heading: 'spells', icon: Sparkles },
  { kind: 'feature', heading: 'abilities', icon: Wand },
  { kind: 'condition', heading: 'conditions', icon: Activity },
  { kind: 'class', heading: 'classes', icon: Shield },
  { kind: 'species', heading: 'species', icon: PersonStanding },
  { kind: 'background', heading: 'backgrounds', icon: Compass },
  { kind: 'item', heading: 'items', icon: Gem },
  { kind: 'monster', heading: 'monsters', icon: Skull },
];

function ResultGroups(props: {
  readonly results: SearchResults;
  readonly query: string;
  readonly campaignId: string | undefined;
  readonly onSelect: (href: string) => void;
  readonly onMore: (more: { readonly kind: CompendiumHitKind; readonly shown: number; readonly last: string }) => void;
}) {
  const t = useTranslations('commandPalette');
  const { results, onSelect } = props;
  return (
    <>
      {results.campaigns.length > 0 && (
        <CommandGroup heading={t('groups.campaigns')}>
          {results.campaigns.map((campaign) => (
            <CommandItem
              key={campaign.id}
              value={`campaign-${campaign.id}`}
              onSelect={() => onSelect(`/campaigns/${campaign.id}`)}
            >
              <Map aria-hidden className="text-primary" />
              {campaign.name}
            </CommandItem>
          ))}
        </CommandGroup>
      )}
      {CONTENT_GROUPS.map(({ kind, heading, icon: Icon }) => {
        const hits = results.content.filter((hit) => hit.kind === kind);
        return (
          hits.length > 0 && (
            <CommandGroup key={kind} heading={t(`groups.${heading}`)}>
              {hits.map((hit) => (
                <CommandItem
                  key={hit.id}
                  value={`${kind}-${hit.id}`}
                  onSelect={() => onSelect(contentHitHref(hit, props.query))}
                >
                  <Icon aria-hidden className="text-primary" />
                  <ContentHitText hit={hit} showCampaign={props.campaignId === undefined} />
                </CommandItem>
              ))}
            </CommandGroup>
          )
        );
      })}
      {HIT_GROUPS.map(({ kind, heading, icon: Icon }) => {
        const hits = results.hits.filter((hit) => hit.kind === kind);
        const last = hits.at(-1);
        const remaining = (results.totals[kind] ?? 0) - hits.length;
        return (
          last !== undefined && (
            <CommandGroup key={kind} heading={t(`groups.${heading}`)}>
              {hits.map((hit) => (
                <CommandItem
                  key={`${hit.slug}-${hit.edition}`}
                  value={hitValue(hit)}
                  onSelect={() => onSelect(hitHref(hit, props.campaignId))}
                >
                  <Icon aria-hidden className="text-primary" />
                  <span className="flex-1">{hit.name}</span>
                  <HitDetails hit={hit} showEdition={props.campaignId === undefined} />
                </CommandItem>
              ))}
              {remaining > 0 && (
                <CommandItem
                  value={`${kind}-more`}
                  onSelect={() => props.onMore({ kind, shown: hits.length, last: hitValue(last) })}
                  className="text-muted-foreground"
                >
                  <ChevronsDown aria-hidden />
                  {t('more', { count: remaining })}
                </CommandItem>
              )}
            </CommandGroup>
          )
        );
      })}
    </>
  );
}

function hitValue(hit: CompendiumHit): string {
  return `${hit.kind}-${hit.slug}-${hit.edition}`;
}

function ContentHitText({ hit, showCampaign }: { readonly hit: ContentHit; readonly showCampaign: boolean }) {
  const t = useTranslations('sessions');
  const sessionName =
    hit.title === ''
      ? t('name', { number: hit.number ?? 0 })
      : t('nameWithTitle', { number: hit.number ?? 0, title: hit.title });
  const name = hit.kind === 'session' ? sessionName : hit.title;
  return (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="flex items-baseline justify-between gap-2">
        <span className="min-w-0 truncate">{name === '' ? hit.excerpt : name}</span>
        {showCampaign && <span className="shrink-0 text-xs text-muted-foreground">{hit.campaignName}</span>}
      </span>
      {name !== '' && hit.excerpt !== '' && (
        <span className="truncate text-xs text-muted-foreground">{hit.excerpt}</span>
      )}
    </span>
  );
}

function HitDetails({ hit, showEdition }: { readonly hit: CompendiumHit; readonly showEdition: boolean }) {
  const t = useTranslations();
  const detail =
    hit.kind === 'spell'
      ? t('spells.level', { level: hit.level ?? 0 })
      : [hit.origin, hit.level === null ? null : t('abilities.level', { level: hit.level })]
          .filter(Boolean)
          .join(' · ');
  return (
    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
      {hit.homebrew && (
        <FlaskConical aria-label={t('compendium.sources.homebrew')} className="size-3.5 text-buff-foreground" />
      )}
      {detail}
      {showEdition && <span className="rounded border border-input px-1 text-[10px]">{hit.edition}</span>}
    </span>
  );
}

function useSearchResults(request: {
  readonly query: string;
  readonly campaignId: string | undefined;
  readonly more: string;
}): SearchResults {
  const { query, campaignId, more } = request;
  const [latest, setLatest] = useState<SearchResults>(EMPTY_RESULTS);
  const hasQuery = query.trim() !== '';
  useEffect(() => {
    if (!hasQuery) {
      return undefined;
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => {
      const scope = campaignId === undefined ? '' : `&${CAMPAIGN_PARAM}=${campaignId}`;
      const shown = more === '' ? '' : `&${MORE_PARAM}=${more}`;
      fetch(`/api/search?q=${encodeURIComponent(query)}${scope}${shown}`, { signal: controller.signal })
        .then((response) => (response.ok ? (response.json() as Promise<SearchResults>) : EMPTY_RESULTS))
        .then(setLatest)
        .catch(() => undefined);
    }, DEBOUNCE_MS);
    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [query, hasQuery, campaignId, more]);
  return hasQuery ? latest : EMPTY_RESULTS;
}

function useShortcut(toggle: () => void): void {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggle();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [toggle]);
}
