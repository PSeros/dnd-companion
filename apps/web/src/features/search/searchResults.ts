import type { CompendiumHit, CompendiumHitKind, CompendiumHitsByKind, ContentHit } from '@dnd/application';
import { compendiumHref } from '../compendium/compendiumLinks';
import { notesWithQueryHref } from '../notes/noteParams';
import { playSessionHref } from '../sessions/sessionParams';
import { wikiPageHref } from '../wiki/wikiParams';

/** Antwort von GET /api/search – geteilt von Endpunkt und Command-Palette. */
export interface SearchResults {
  readonly campaigns: readonly { readonly id: string; readonly name: string }[];
  readonly content: readonly ContentHit[];
  readonly hits: readonly CompendiumHit[];
  readonly totals: CompendiumHitsByKind['totals'];
}

export const EMPTY_RESULTS: SearchResults = { campaigns: [], content: [], hits: [], totals: {} };

/** Sucht man innerhalb eines Abenteuers, gelten dessen Regelversion und Homebrew („?abenteuer=<id>“). */
export const CAMPAIGN_PARAM = 'abenteuer';

/** Wie viele Treffer je Art die Palette zeigen will, nachdem man „Weitere“ gewählt hat („?weitere=monster:25“) */
export const MORE_PARAM = 'weitere';
/** Gerade, damit global (beide Regelversionen) Paare zusammenbleiben */
export const HITS_PER_GROUP = 6;
export const MORE_PER_CLICK = 20;
const MAX_PER_GROUP = 200;

export type GroupLimits = Readonly<Partial<Record<CompendiumHitKind, number>>>;

export function moreParamOf(limits: GroupLimits): string {
  return Object.entries(limits)
    .map(([kind, limit]) => `${kind}:${limit}`)
    .join(',');
}

export function groupLimitsOf(param: string | null): (kind: CompendiumHitKind) => number {
  const wanted = new Map(
    (param ?? '').split(',').map((pair) => {
      const [kind = '', limit = ''] = pair.split(':');
      return [kind, Number.parseInt(limit, 10)] as const;
    }),
  );
  return (kind) => {
    const limit = wanted.get(kind);
    return limit === undefined || Number.isNaN(limit) ? HITS_PER_GROUP : Math.min(Math.max(limit, 0), MAX_PER_GROUP);
  };
}

export function hitHref(hit: CompendiumHit, campaignId?: string): string {
  return compendiumHref({ kind: hit.kind, slug: hit.slug, edition: hit.edition, campaignId });
}

/** Notizen haben keine eigene Seite: Der Treffer öffnet die Pinnwand, gefiltert auf diese Notiz. */
export function contentHitHref(hit: ContentHit, query: string): string {
  if (hit.kind === 'wikiPage') {
    return wikiPageHref(hit.campaignId, hit.id);
  }
  if (hit.kind === 'session') {
    return playSessionHref(hit.campaignId, hit.id);
  }
  return notesWithQueryHref(hit.campaignId, hit.title === '' ? query : hit.title);
}

const CAMPAIGN_PATH = /^\/campaigns\/([0-9a-f-]{36})(?:\/|$)/;

/** Abenteuer-ID aus einem Pfad wie /campaigns/<id>/spells */
export function campaignIdFromPath(pathname: string): string | undefined {
  return CAMPAIGN_PATH.exec(pathname)?.[1];
}
