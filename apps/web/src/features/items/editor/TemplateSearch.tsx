'use client';

import { matchesSearch } from '@dnd/domain';
import { useState, useTransition } from 'react';
import { Input } from '@/components/ui/input';
import { FIELD } from './editorStyles';

const SHOWN = 6;

export interface TemplateRow {
  readonly id: string;
  readonly name: string;
  readonly detail: string;
}

/** Suchfeld für Vorlagen; ein Klick lädt die gewählte und leert die Suche. */
export function TemplateSearch<T extends TemplateRow>(props: {
  readonly templates: readonly T[];
  readonly label: string;
  readonly placeholder: string;
  readonly emptyText: string;
  readonly onPick: (template: T) => Promise<void>;
}) {
  const [query, setQuery] = useState('');
  const [pending, startTransition] = useTransition();
  const matches = query.trim() === '' ? [] : props.templates.filter((template) => matchesSearch(template.name, query));
  const pick = (template: T) =>
    startTransition(async () => {
      await props.onPick(template);
      setQuery('');
    });
  return (
    <div className="relative">
      <label className={FIELD}>
        {props.label}
        <Input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={props.placeholder}
          aria-busy={pending}
          className="h-9"
        />
      </label>
      {query.trim() !== '' && (
        <ul
          aria-label={props.label}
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
          {matches.length === 0 && <li className="px-3 py-2 text-sm text-muted-foreground">{props.emptyText}</li>}
        </ul>
      )}
    </div>
  );
}
