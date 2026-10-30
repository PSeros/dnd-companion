'use client';

import { type InventoryEntryId, ITEM_CATEGORIES, ITEM_RARITIES, type ItemCategory, type ItemRarity } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { type FormEvent, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { changeInventoryAction } from './actions';
import type { Place } from './inventoryPresenter';

const SELECT = 'h-9 rounded-md border bg-background px-2 text-sm text-foreground';
const FIELD = 'flex flex-col gap-1 text-xs text-muted-foreground';

/** Ein Gegenstand nur für diesen Charakter, etwa ein versiegelter Brief oder ein Erbstück */
export function CustomItemForm(props: {
  readonly characterId: string;
  readonly places: readonly Place[];
  readonly onAdded: (message: string) => void;
}) {
  const t = useTranslations();
  const [pending, startTransition] = useTransition();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    startTransition(async () => {
      const state = await changeInventoryAction(props.characterId, customChange(data));
      if (state.status !== 'error') {
        form.reset();
      }
      props.onAdded(
        state.status === 'error'
          ? state.message
          : t('characters.inventory.dialog.added', { name: String(data.get('name') ?? '') }),
      );
    });
  };
  return (
    <form onSubmit={submit} className="grid min-h-0 gap-3 overflow-y-auto sm:grid-cols-3">
      <p className="text-sm text-muted-foreground sm:col-span-3">{t('characters.inventory.dialog.customHint')}</p>
      <label className={`${FIELD} sm:col-span-3`}>
        {t('characters.inventory.dialog.name')}
        <Input name="name" required maxLength={80} className="h-9" />
      </label>
      <label className={FIELD}>
        {t('characters.inventory.dialog.category')}
        <select name="category" defaultValue="gear" className={SELECT}>
          {ITEM_CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {t(`items.categories.${category}`)}
            </option>
          ))}
        </select>
      </label>
      <label className={FIELD}>
        {t('characters.inventory.dialog.rarity')}
        <select name="rarity" defaultValue="" className={SELECT}>
          <option value="">{t('characters.inventory.dialog.nonmagic')}</option>
          {ITEM_RARITIES.map((rarity) => (
            <option key={rarity} value={rarity}>
              {t(`items.rarities.${rarity}`)}
            </option>
          ))}
        </select>
      </label>
      <label className={FIELD}>
        {t('characters.inventory.dialog.target')}
        <select name="place" defaultValue="" className={SELECT}>
          {props.places.map((place) => (
            <option key={place.containerId ?? 'body'} value={place.containerId ?? ''}>
              {place.label}
            </option>
          ))}
        </select>
      </label>
      <label className={FIELD}>
        {t('characters.inventory.quantity')}
        <Input name="quantity" type="number" min={1} defaultValue={1} className="h-9" />
      </label>
      <label className={FIELD}>
        {t('characters.inventory.dialog.weight')}
        <Input name="weight" inputMode="decimal" placeholder="0,5" className="h-9" />
      </label>
      <label className={FIELD}>
        {t('characters.inventory.dialog.charges')}
        <Input name="charges" type="number" min={1} max={100} className="h-9" />
      </label>
      <label className={`${FIELD} sm:col-span-3`}>
        {t('characters.inventory.dialog.description')}
        <Textarea name="description" rows={4} maxLength={4000} />
      </label>
      <div className="flex flex-wrap gap-4 text-sm sm:col-span-2">
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="attunement" className="size-4 accent-primary" />
          {t('characters.inventory.dialog.attunement')}
        </label>
        <label className="inline-flex items-center gap-2">
          <input type="checkbox" name="container" className="size-4 accent-primary" />
          {t('characters.inventory.dialog.container')}
        </label>
      </div>
      <Button type="submit" disabled={pending} className="sm:justify-self-end">
        {t('characters.inventory.add')}
      </Button>
    </form>
  );
}

function customChange(data: FormData) {
  const text = (name: string) => String(data.get(name) ?? '').trim();
  const weight = text('weight').replace(',', '.');
  const charges = text('charges');
  const place = text('place');
  return {
    kind: 'addCustomItem' as const,
    quantity: Math.max(1, Number(text('quantity')) || 1),
    containerId: place === '' ? null : (place as InventoryEntryId),
    item: {
      name: text('name'),
      category: text('category') as ItemCategory,
      rarity: text('rarity') === '' ? null : (text('rarity') as ItemRarity),
      weight: weight === '' ? null : Number(weight),
      attunement: data.get('attunement') !== null,
      charges: charges === '' ? null : Number(charges),
      container: data.get('container') !== null,
      description: text('description'),
    },
  };
}
