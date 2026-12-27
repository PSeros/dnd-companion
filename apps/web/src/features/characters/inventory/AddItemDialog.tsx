'use client';

import type { InventoryChange } from '@dnd/application';
import { type Edition, type InventoryEntryId, matchesSearch } from '@dnd/domain';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { type Loaded, useJson } from '../../shared/useJson';
import { changeInventoryAction } from './actions';
import type { Place } from './inventoryPresenter';
import { copyChoiceOf, type CopyFields, initialCopy } from './copyFields';
import { CopyFieldsView } from './CopyFieldsView';
import type { ItemOption, Treasury } from './itemOptions';

const SHOWN_RESULTS = 40;

export interface AddItemProps {
  readonly characterId: string;
  readonly edition: Edition;
  readonly places: readonly Place[];
}

/**
 * Aus der Schatzkammer, die erst beim Öffnen lädt; der Dialog bleibt offen, damit mehreres nacheinander geht. Beim
 * nächsten Öffnen steht die Liste sofort da und wird im Hintergrund erneuert (neues Homebrew).
 */
export function AddItemDialog(props: AddItemProps) {
  const t = useTranslations('characters.inventory');
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const treasury = useJson<Treasury>(open ? `/api/treasury?edition=${props.edition}` : null);
  const toggle = (next: boolean) => {
    setOpen(next);
    setStatus(null);
  };
  return (
    <Dialog open={open} onOpenChange={toggle}>
      <DialogTrigger asChild>
        <Button variant="outline" className="border-buff-border text-buff-foreground">
          <Plus aria-hidden />
          {t('add')}
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[90vh] flex-col gap-3 sm:max-w-2xl">
        <DialogTitle className="font-display text-xl">{t('dialog.title')}</DialogTitle>
        <DialogDescription>{t('dialog.intro')}</DialogDescription>
        <CatalogPicker {...props} treasury={treasury} onAdded={setStatus} />
        <p role="status" className="min-h-5 text-sm text-muted-foreground">
          {status}
        </p>
      </DialogContent>
    </Dialog>
  );
}

interface PickerProps extends AddItemProps {
  readonly onAdded: (message: string) => void;
}

function CatalogPicker(props: PickerProps & { readonly treasury: Loaded<Treasury> }) {
  const t = useTranslations('characters.inventory.dialog');
  const { treasury } = props;
  const [query, setQuery] = useState('');
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <Input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={t('search')}
        aria-label={t('searchLabel')}
        className="h-10"
        autoFocus
      />
      {treasury.status === 'loading' && <Skeleton aria-label={t('loading')} className="h-60 rounded-xl" />}
      {treasury.status === 'failed' && (
        <p role="alert" className="text-sm text-destructive">
          {t('loadFailed')}
        </p>
      )}
      {treasury.status === 'loaded' && <Matches {...props} treasury={treasury.data} query={query} />}
    </div>
  );
}

function Matches(props: PickerProps & { readonly treasury: Treasury; readonly query: string }) {
  const t = useTranslations('characters.inventory.dialog');
  const { query } = props;
  const [picked, setPicked] = useState<string | null>(null);
  const matches = props.treasury.options.filter((option) => query.trim() === '' || matchesSearch(option.name, query));
  return (
    <ul aria-label={t('tabCatalog')} className="min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1">
      {matches.slice(0, SHOWN_RESULTS).map((option) => (
        <li
          key={option.id}
          className={cn('rounded-lg border', picked === option.id && 'border-buff-border bg-secondary/50')}
        >
          <button
            type="button"
            aria-expanded={picked === option.id}
            onClick={() => setPicked(picked === option.id ? null : option.id)}
            className="flex w-full items-center gap-3 px-3 py-2 text-left"
          >
            <span className="min-w-0 flex-1">
              <span className="block font-medium text-heading">{option.name}</span>
              <span className="block truncate text-xs text-muted-foreground">{option.detail}</span>
            </span>
            <span className="shrink-0 text-xs text-muted-foreground">{option.meta}</span>
          </button>
          {picked === option.id && <AddOptionForm {...props} option={option} />}
        </li>
      ))}
      {matches.length === 0 && <li className="p-3 text-sm text-muted-foreground">{t('noResults')}</li>}
      {matches.length > SHOWN_RESULTS && (
        <li className="p-2 text-xs text-muted-foreground">{t('more', { count: matches.length - SHOWN_RESULTS })}</li>
      )}
    </ul>
  );
}

function AddOptionForm(props: PickerProps & { readonly treasury: Treasury; readonly option: ItemOption }) {
  const t = useTranslations('characters.inventory');
  const { option } = props;
  const [quantity, setQuantity] = useState(option.pack ? 1 : option.bundle);
  const [place, setPlace] = useState<string>('');
  const [base, setBase] = useState<string>('');
  const [copy, setCopy] = useState<CopyFields>(initialCopy(option));
  const [pending, startTransition] = useTransition();
  const bases = props.treasury.bases.filter((candidate) => candidate.kind === option.baseKind);
  const choice = copyChoiceOf(copy, { option, spells: props.treasury.scrollSpells });
  const add = () =>
    startTransition(async () => {
      const change: InventoryChange = {
        kind: 'addItem',
        itemId: option.id,
        quantity,
        containerId: place === '' ? null : (place as InventoryEntryId),
        baseItemId: base === '' ? null : base,
        ...(choice === null ? {} : { copy: choice }),
      };
      const state = await changeInventoryAction(props.characterId, change);
      props.onAdded(state.status === 'error' ? state.message : t('dialog.added', { name: option.name }));
    });
  return (
    <div className="flex flex-wrap items-end gap-3 px-3 pb-3">
      <label className="flex flex-col gap-1 text-xs text-muted-foreground">
        {t('quantity')}
        <Input
          type="number"
          min={1}
          value={quantity}
          onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
          className="h-9 w-20"
        />
      </label>
      <label className="flex flex-col gap-1 text-xs text-muted-foreground">
        {t('dialog.target')}
        <select
          value={place}
          onChange={(event) => setPlace(event.target.value)}
          className="h-9 rounded-md border bg-background px-2 text-sm text-foreground"
        >
          {props.places.map((candidate) => (
            <option key={candidate.containerId ?? 'body'} value={candidate.containerId ?? ''}>
              {candidate.label}
            </option>
          ))}
        </select>
      </label>
      {option.baseKind !== null && (
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          {t('dialog.base')}
          <select
            value={base}
            onChange={(event) => setBase(event.target.value)}
            className="h-9 rounded-md border bg-background px-2 text-sm text-foreground"
          >
            <option value="">{t('dialog.baseNone')}</option>
            {bases.map((candidate) => (
              <option key={candidate.id} value={candidate.id}>
                {candidate.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <CopyFieldsView option={option} spells={props.treasury.scrollSpells} fields={copy} onChange={setCopy} />
      <Button
        type="button"
        onClick={add}
        disabled={pending || (option.spellScroll && choice?.scroll === undefined)}
        className="ml-auto"
      >
        {option.pack ? t('dialog.addPack') : t('add')}
      </Button>
    </div>
  );
}
