'use client';

import type { CopyChoice, InventoryChange } from '@dnd/application';
import { type InventoryEntryId, MAX_SPELL_LEVEL, matchesSearch } from '@dnd/domain';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { changeInventoryAction } from './actions';
import type { Place } from './inventoryPresenter';
import type { BaseOption, ItemOption, ScrollSpellOption } from './itemOptions';

const SHOWN_RESULTS = 40;

export interface AddItemProps {
  readonly characterId: string;
  readonly options: readonly ItemOption[];
  readonly bases: readonly BaseOption[];
  readonly scrollSpells: readonly ScrollSpellOption[];
  readonly places: readonly Place[];
}

/** Aus der Schatzkammer; der Dialog bleibt offen, damit mehreres nacheinander geht. */
export function AddItemDialog(props: AddItemProps) {
  const t = useTranslations('characters.inventory');
  const [status, setStatus] = useState<string | null>(null);
  return (
    <Dialog onOpenChange={() => setStatus(null)}>
      <DialogTrigger asChild>
        <Button variant="outline" className="border-buff-border text-buff-foreground">
          <Plus aria-hidden />
          {t('add')}
        </Button>
      </DialogTrigger>
      <DialogContent className="flex max-h-[90vh] flex-col gap-3 sm:max-w-2xl">
        <DialogTitle className="font-display text-xl">{t('dialog.title')}</DialogTitle>
        <DialogDescription>{t('dialog.intro')}</DialogDescription>
        <CatalogPicker {...props} onAdded={setStatus} />
        <p role="status" className="min-h-5 text-sm text-muted-foreground">
          {status}
        </p>
      </DialogContent>
    </Dialog>
  );
}

function CatalogPicker(props: AddItemProps & { readonly onAdded: (message: string) => void }) {
  const t = useTranslations('characters.inventory.dialog');
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string | null>(null);
  const matches = props.options.filter((option) => query.trim() === '' || matchesSearch(option.name, query));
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
    </div>
  );
}

function AddOptionForm(
  props: AddItemProps & { readonly option: ItemOption; readonly onAdded: (message: string) => void },
) {
  const t = useTranslations('characters.inventory');
  const { option } = props;
  const [quantity, setQuantity] = useState(option.pack ? 1 : option.bundle);
  const [place, setPlace] = useState<string>('');
  const [base, setBase] = useState<string>('');
  const [copy, setCopy] = useState<CopyFields>(initialCopy(option));
  const [pending, startTransition] = useTransition();
  const bases = props.bases.filter((candidate) => candidate.kind === option.baseKind);
  const choice = copyChoiceOf(copy, { option, spells: props.scrollSpells });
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
      <CopyFieldsView option={option} spells={props.scrollSpells} fields={copy} onChange={setCopy} />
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

/** Was je Exemplar gewählt wird, solange es noch Text in den Feldern ist */
interface CopyFields {
  readonly variant: string;
  readonly spellId: string;
  readonly level: string;
  readonly rolledCharges: string;
}

function initialCopy(option: ItemOption): CopyFields {
  return { variant: option.variants[0] ?? '', spellId: '', level: '', rolledCharges: '' };
}

/** null: Für dieses Exemplar ist nichts zu wählen. Ohne Wurf beginnt ein gewürfelter Bestand voll. */
function copyChoiceOf(
  fields: CopyFields,
  context: { readonly option: ItemOption; readonly spells: readonly ScrollSpellOption[] },
): CopyChoice | null {
  const { option } = context;
  const spell = context.spells.find(({ id }) => id === fields.spellId);
  const rolled = Number(fields.rolledCharges);
  const choice: CopyChoice = {
    ...(option.variants.length === 0 ? {} : { variant: fields.variant }),
    ...(option.spellScroll && spell !== undefined
      ? { scroll: { spellId: spell.id, level: fields.level === '' ? spell.level : Number(fields.level) } }
      : {}),
    ...(option.rolledCharges === null || fields.rolledCharges.trim() === '' || !Number.isInteger(rolled)
      ? {}
      : { rolledCharges: rolled }),
  };
  return Object.keys(choice).length === 0 ? null : choice;
}

const FIELD = 'h-9 rounded-md border bg-background px-2 text-sm text-foreground';

function CopyFieldsView(props: {
  readonly option: ItemOption;
  readonly spells: readonly ScrollSpellOption[];
  readonly fields: CopyFields;
  readonly onChange: (fields: CopyFields) => void;
}) {
  const t = useTranslations('characters.inventory.dialog');
  const { option, fields } = props;
  const set = (part: Partial<CopyFields>) => props.onChange({ ...fields, ...part });
  return (
    <>
      {option.variants.length > 0 && (
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          {t('variant')}
          <select value={fields.variant} onChange={(event) => set({ variant: event.target.value })} className={FIELD}>
            {option.variants.map((variant) => (
              <option key={variant} value={variant}>
                {variant}
              </option>
            ))}
          </select>
        </label>
      )}
      {option.spellScroll && <ScrollFields spells={props.spells} fields={fields} onChange={set} />}
      {option.rolledCharges !== null && (
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          {t('rolledCharges', { dice: option.rolledCharges })}
          <Input
            inputMode="numeric"
            value={fields.rolledCharges}
            onChange={(event) => set({ rolledCharges: event.target.value })}
            className="h-9 w-20"
          />
        </label>
      )}
    </>
  );
}

/** Der Zauber nach Grad; der Grad der Rolle ist mindestens der des Zaubers. */
function ScrollFields(props: {
  readonly spells: readonly ScrollSpellOption[];
  readonly fields: CopyFields;
  readonly onChange: (part: Partial<CopyFields>) => void;
}) {
  const t = useTranslations('characters.inventory.dialog');
  const tSpells = useTranslations('characters.spells');
  const { fields } = props;
  const spell = props.spells.find(({ id }) => id === fields.spellId);
  const minimum = spell?.level ?? 0;
  const levels = Array.from({ length: MAX_SPELL_LEVEL - minimum + 1 }, (_, index) => minimum + index);
  return (
    <>
      <label className="flex flex-col gap-1 text-xs text-muted-foreground">
        {t('scrollSpell')}
        <select
          value={fields.spellId}
          onChange={(event) => props.onChange({ spellId: event.target.value, level: '' })}
          className={cn(FIELD, 'max-w-56')}
        >
          <option value="">{t('scrollSpellNone')}</option>
          {props.spells.map((candidate) => (
            <option key={candidate.id} value={candidate.id}>
              {candidate.name} (
              {candidate.level === 0 ? tSpells('cantrips') : tSpells('grade', { level: candidate.level })})
            </option>
          ))}
        </select>
      </label>
      {spell !== undefined && (
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          {t('scrollLevel')}
          <select
            value={fields.level === '' ? String(minimum) : fields.level}
            onChange={(event) => props.onChange({ level: event.target.value })}
            className={FIELD}
          >
            {levels.map((level) => (
              <option key={level} value={level}>
                {level === 0 ? tSpells('cantrips') : tSpells('grade', { level })}
              </option>
            ))}
          </select>
        </label>
      )}
    </>
  );
}
