'use client';

import type { CustomItem, Edition } from '@dnd/domain';
import { itemFromCustom } from '@dnd/domain';
import { Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Markdown } from '@/components/markdown/Markdown';
import { itemTypeText } from '../../compendium/components/itemTypeText';
import { effectText } from './effectLabels';
import { itemPreviewFacts } from './itemPreviewFacts';

/** So erscheint der Gegenstand später auf der Karte – ohne die Werte des Charakters. */
export function ItemPreview(props: { readonly item: CustomItem; readonly edition: Edition }) {
  const t = useTranslations();
  const item = itemFromCustom(props.item, { id: 'preview', slug: 'preview', edition: props.edition });
  const facts = itemPreviewFacts(item, t);
  return (
    <article
      aria-label={t('itemEditor.preview')}
      className="space-y-4 rounded-2xl border border-buff-border bg-card p-4 sm:p-5"
    >
      <header>
        <p className="text-xs tracking-wider text-muted-foreground uppercase">{itemTypeText(item, t)}</p>
        <h2 className="font-display text-2xl font-semibold break-words text-heading">
          {item.name === '' ? t('itemEditor.newTitle') : item.name}
        </h2>
      </header>
      {facts.length > 0 && (
        <dl className="grid grid-cols-2 gap-2">
          {facts.map(([label, value]) => (
            <div key={label} className="rounded-lg bg-muted px-3 py-2">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="font-medium text-heading">{value}</dd>
            </div>
          ))}
        </dl>
      )}
      {item.mechanics.passive.length > 0 && (
        <ul className="space-y-1 text-sm">
          {item.mechanics.passive.map(({ change }, index) => (
            <li key={index} className="flex items-center gap-2">
              <Sparkles aria-hidden className="size-4 shrink-0 text-buff-foreground" />
              {effectText(change, t)}
            </li>
          ))}
        </ul>
      )}
      {item.description !== '' && <Markdown>{item.description}</Markdown>}
    </article>
  );
}
