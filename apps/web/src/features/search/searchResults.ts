import type { CompendiumHit, ContentHit } from '@dnd/application';
import { compendiumHref } from '../compendium/compendiumLinks';
import { notesWithQueryHref } from '../notes/noteParams';
import { playSessionHref } from '../sessions/sessionParams';
import { wikiPageHref } from '../wiki/wikiParams';

/** Antwort von GET /api/search – geteilt von Endpunkt und Command-Palette. */
export interface SearchResults {
  readonly campaigns: readonly { readonly id: string; readonly name: string }[];
  readonly content: readonly ContentHit[];
  readonly hits: readonly CompendiumHit[];
}

export const EMPTY_RESULTS: SearchResults = { campaigns: [], content: [], hits: [] };

/** Sucht man innerhalb eines Abenteuers, gelten dessen Regelversion und Homebrew („?abenteuer=<id>“). */
export const CAMPAIGN_PARAM = 'abenteuer';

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
