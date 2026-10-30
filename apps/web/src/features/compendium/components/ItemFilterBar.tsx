'use client';

import {
  type ContentPack,
  ITEM_CATEGORIES,
  ITEM_RARITIES,
  type ItemCategory,
  type ItemFilter,
  type ItemRarity,
} from '@dnd/domain';
import { Gem, RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { itemFilterFromParams, itemFilterToParams } from '../itemFilterParams';
import { toggle, useUrlFilter } from '../useUrlFilter';
import { FilterRow, ScopeFilterRow, SearchField } from './CatalogFilters';
import { FilterChip } from './FilterChip';

const CODEC = { fromParams: itemFilterFromParams, toParams: itemFilterToParams };

export function ItemFilterBar({ packs }: { readonly packs: readonly ContentPack[] }) {
  const t = useTranslations('items');
  const { filter, update, pending } = useUrlFilter<ItemFilter>(CODEC);
  const setMagic = (magic: boolean) => update({ ...filter, magic: filter.magic === magic ? undefined : magic });
  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 sm:p-5" aria-busy={pending}>
      <SearchField
        initial={filter.query ?? ''}
        onSearch={(query) => update({ ...filter, query })}
        label={t('searchLabel')}
        placeholder={t('searchPlaceholder')}
      />
      <ScopeFilterRow filter={filter} showEdition packs={packs} onChange={update} />
      <FilterRow label={t('filters.categories')}>
        {ITEM_CATEGORIES.map((category) => (
          <FilterChip
            key={category}
            pressed={filter.categories?.includes(category) ?? false}
            onToggle={() => update({ ...filter, categories: toggle<ItemCategory>(filter.categories, category) })}
          >
            {t(`categories.${category}`)}
          </FilterChip>
        ))}
      </FilterRow>
      <FilterRow label={t('filters.rarities')}>
        {ITEM_RARITIES.map((rarity) => (
          <FilterChip
            key={rarity}
            pressed={filter.rarities?.includes(rarity) ?? false}
            onToggle={() => update({ ...filter, rarities: toggle<ItemRarity>(filter.rarities, rarity) })}
          >
            {t(`rarities.${rarity}`)}
          </FilterChip>
        ))}
      </FilterRow>
      <FilterRow label={t('filters.flags')}>
        <FilterChip pressed={filter.magic === true} onToggle={() => setMagic(true)}>
          <Gem aria-hidden />
          {t('magic')}
        </FilterChip>
        <FilterChip pressed={filter.magic === false} onToggle={() => setMagic(false)}>
          {t('mundane')}
        </FilterChip>
        <FilterChip
          pressed={filter.attunement === true}
          onToggle={() => update({ ...filter, attunement: !filter.attunement || undefined })}
        >
          {t('attunementOnly')}
        </FilterChip>
        <Button variant="ghost" size="sm" className="ml-auto text-muted-foreground" onClick={() => update({})}>
          <RotateCcw aria-hidden />
          {t('reset')}
        </Button>
      </FilterRow>
    </div>
  );
}
