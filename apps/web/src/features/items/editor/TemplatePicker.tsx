'use client';

import { type Item, type ItemCategory, matchesSearch } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Input } from '@/components/ui/input';
import { itemTemplateAction } from '../actions';
import type { ItemTemplate } from '../itemTemplates';
import { FIELD } from './editorStyles';

const SHOWN = 6;

/** Sucht nur unter Gegenständen der gewählten Art; ein Klick übernimmt alle Werte samt Text. */
export function TemplatePicker(props: {
  readonly templates: readonly ItemTemplate[];
  readonly category: ItemCategory;
  readonly onPick: (template: Item) => void;
}) {
  const t = useTranslations('itemEditor');
  const [query, setQuery] = useState('');
  const [pending, startTransition] = useTransition();
  const matches =
    query.trim() === ''
      ? []
      : props.templates.filter(
          (template) => template.category === props.category && matchesSearch(template.name, query),
        );
  const pick = (template: ItemTemplate) =>
    startTransition(async () => {
      const item = await itemTemplateAction({ slug: template.slug, edition: template.edition });
      if (item !== null) {
        props.onPick(item);
        setQuery('');
      }
    });
  return (
    <div className="relative">
      <label className={FIELD}>
        {t('template')}
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t('templateSearch')}
          aria-busy={pending}
          className="h-9"
        />
      </label>
      {query.trim() !== '' && (
        <ul
          aria-label={t('template')}
          className="absolute inset-x-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-lg border bg-popover p-1 shadow-lg"
        >
          {matches.slice(0, SHOWN).map((template) => (
            <li key={template.id}>
              <button
                type="button"
                disabled={pending}
                onClick={() => pick(template)}
                className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
              >
                <span className="font-medium text-heading">{template.name}</span>
                <span className="truncate text-xs text-muted-foreground">{template.detail}</span>
              </button>
            </li>
          ))}
          {matches.length === 0 && <li className="px-3 py-2 text-sm text-muted-foreground">{t('templateNone')}</li>}
        </ul>
      )}
    </div>
  );
}
