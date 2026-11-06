'use client';

import type { WikiPageSummary } from '@dnd/application';
import { wikilinkKey } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { loadWikiLinkPreview, searchWikiLinkRules } from './wikiLinkClient';

/** Was jeder Editor zum Verlinken braucht: bekannte Ziele, Vorschläge, Regelsuche und Vorschau. */
export function useWikiLinkLookup(input: {
  readonly campaignId: string;
  readonly pages: readonly WikiPageSummary[];
  /** Link-Ziele, die im Text vorkommen und nicht im Baum stehen, also Regeln */
  readonly knownLinks: readonly string[];
  readonly excludePageId?: string;
}) {
  const t = useTranslations('wiki.editor');
  const titles = useMemo(
    () => new Set([...input.pages.map((page) => page.title), ...input.knownLinks].map(wikilinkKey)),
    [input.pages, input.knownLinks],
  );
  const suggestions = useMemo(
    () =>
      input.pages
        .filter((page) => page.id !== input.excludePageId)
        .map((page) => ({ title: page.title, detail: page.type })),
    [input.pages, input.excludePageId],
  );
  return {
    lookup: { exists: (title: string) => titles.has(wikilinkKey(title)) },
    suggestions,
    searchRules: (query: string) => searchWikiLinkRules(input.campaignId, query),
    preview: (title: string) => loadWikiLinkPreview(input.campaignId, title),
    completionsLabel: t('suggestions'),
    secretLabel: t('secretLabel'),
  };
}
