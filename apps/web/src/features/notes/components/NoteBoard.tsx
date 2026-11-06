'use client';

import type { NoteView } from '@dnd/application';
import { Plus, Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { OptionSelect } from '@/components/ui/option-select';
import { type AudienceOption, audienceOptions } from '../../wiki/audienceOption';
import type { WikiLinkTargets } from '../../wiki/wikiLinkTargets';
import { ALL, NO_FILTER, NOTE_SORTS, noteAuthors, type NoteFilter, type NoteSort, notesOnBoard } from '../noteBoard';
import { NoteCard } from './NoteCard';
import { type NoteEditContext, NoteDialog } from './NoteDialog';

/** Was gerade geschrieben wird: eine neue Notiz oder eine vorhandene */
type Writing = { readonly kind: 'new' } | { readonly kind: 'edit'; readonly id: string } | null;

/** Die Pinnwand: Suche und Filter halten sie überschaubar, gefiltert wird im Browser über das, was der Server zeigt. */
export function NoteBoard(
  props: NoteEditContext & {
    readonly notes: readonly NoteView[];
    readonly targets: WikiLinkTargets;
    /** Vorbelegte Suche, wenn man über die Schnellsuche kommt */
    readonly initialQuery: string;
  },
) {
  const t = useTranslations('notes');
  const [filter, setFilter] = useState<NoteFilter>({ ...NO_FILTER, query: props.initialQuery });
  const [writing, setWriting] = useState<Writing>(null);
  const change = (update: Partial<NoteFilter>) => setFilter((current) => ({ ...current, ...update }));
  const shown = notesOnBoard(props.notes, { filter, gmUserId: props.gmUserId });
  const edited = writing?.kind === 'edit' ? props.notes.find((note) => note.id === writing.id) : undefined;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="min-w-40 flex-1 text-2xl font-semibold">{t('title')}</h1>
        <Button type="button" onClick={() => setWriting({ kind: 'new' })}>
          <Plus aria-hidden />
          {t('new')}
        </Button>
      </div>
      <NoteFilters notes={props.notes} gmUserId={props.gmUserId} filter={filter} onChange={change} />
      {shown.length === 0 ? (
        <p className="rounded-xl border bg-card p-6 text-muted-foreground">
          {props.notes.length === 0 ? t('empty') : t('noMatches')}
        </p>
      ) : (
        <div className="columns-[17rem] gap-3">
          {shown.map((note) => (
            <NoteCard
              key={note.id}
              campaignId={props.campaignId}
              note={note}
              targets={props.targets}
              gmUserId={props.gmUserId}
              onEdit={() => setWriting({ kind: 'edit', id: note.id })}
            />
          ))}
        </div>
      )}
      {(writing?.kind === 'new' || edited !== undefined) && (
        <NoteDialog context={props} existing={edited ?? null} onDone={() => setWriting(null)} />
      )}
    </div>
  );
}

function NoteFilters(props: {
  readonly notes: readonly NoteView[];
  readonly gmUserId: string | null;
  readonly filter: NoteFilter;
  readonly onChange: (update: Partial<NoteFilter>) => void;
}) {
  const t = useTranslations('notes');
  const tVisibility = useTranslations('wiki.visibility');
  const { filter, onChange } = props;
  const authors = noteAuthors(props.notes).map((author) => ({
    value: author.id,
    label: author.own ? t('filter.authorMe') : t('filter.authorName', { name: author.name ?? t('unknownAuthor') }),
  }));
  const author = authors.some((option) => option.value === filter.author) ? filter.author : ALL;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative min-w-56 flex-1">
        <Search aria-hidden className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          aria-label={t('search')}
          placeholder={t('search')}
          value={filter.query}
          onChange={(event) => onChange({ query: event.target.value })}
          className="pl-9"
        />
      </div>
      <OptionSelect
        name="author"
        ariaLabel={t('filter.author')}
        value={author}
        onValueChange={(value) => onChange({ author: value })}
        options={[{ value: ALL, label: t('filter.authorAll') }, ...authors]}
      />
      <OptionSelect<AudienceOption | typeof ALL>
        name="audience"
        ariaLabel={t('filter.audience')}
        value={filter.audience}
        onValueChange={(value) => onChange({ audience: value })}
        options={[
          { value: ALL, label: t('filter.audienceAll') },
          ...audienceOptions(props.gmUserId).map((option) => ({
            value: option,
            label: t('filter.audienceOption', { option: tVisibility(option) }),
          })),
        ]}
      />
      <OptionSelect<NoteSort>
        name="sort"
        ariaLabel={t('filter.sort')}
        value={filter.sort}
        onValueChange={(sort) => onChange({ sort })}
        options={NOTE_SORTS.map((sort) => ({ value: sort, label: t(`filter.${sort}`) }))}
      />
    </div>
  );
}
