import type { WikiLinkTarget } from '@dnd/application';
import { compendiumHref } from '@/features/compendium/compendiumLinks';
import { newWikiPageHref, wikiPageHref } from './wikiParams';

/** Link-Schlüssel (`wikilinkKey`) → Adresse; was fehlt, gibt es für den Benutzer nicht. */
export type WikiLinkTargets = Readonly<Record<string, string>>;

export function wikiLinkTargetHref(campaignId: string, target: WikiLinkTarget): string {
  return target.kind === 'page'
    ? wikiPageHref(campaignId, target.id)
    : compendiumHref({ kind: target.ruleKind, slug: target.slug, edition: target.edition, campaignId });
}

export function wikiLinkHref(
  campaignId: string,
  link: { readonly targets: WikiLinkTargets; readonly key: string; readonly title: string },
): { readonly href: string; readonly missing: boolean } {
  const href = link.targets[link.key];
  return href === undefined
    ? { href: newWikiPageHref(campaignId, link.title), missing: true }
    : { href, missing: false };
}
