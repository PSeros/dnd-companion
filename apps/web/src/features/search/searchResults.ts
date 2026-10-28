import type { CompendiumHit } from '@dnd/application';
import { compendiumHref } from '../compendium/compendiumLinks';

/** Antwort von GET /api/search – geteilt von Endpunkt und Command-Palette. */
export interface SearchResults {
  readonly campaigns: readonly { readonly id: string; readonly name: string }[];
  readonly hits: readonly CompendiumHit[];
}

export const EMPTY_RESULTS: SearchResults = { campaigns: [], hits: [] };

/** Sucht man innerhalb eines Abenteuers, gelten dessen Regelversion und Homebrew („?abenteuer=<id>“). */
export const CAMPAIGN_PARAM = 'abenteuer';

export function hitHref(hit: CompendiumHit, campaignId?: string): string {
  return compendiumHref({ kind: hit.kind, slug: hit.slug, edition: hit.edition, campaignId });
}

const CAMPAIGN_PATH = /^\/campaigns\/([0-9a-f-]{36})(?:\/|$)/;

/** Abenteuer-ID aus einem Pfad wie /campaigns/<id>/spells */
export function campaignIdFromPath(pathname: string): string | undefined {
  return CAMPAIGN_PATH.exec(pathname)?.[1];
}
