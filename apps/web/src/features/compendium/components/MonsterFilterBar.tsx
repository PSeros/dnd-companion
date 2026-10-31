'use client';

import {
  CHALLENGE_RATINGS,
  challengeRatingText,
  CREATURE_SIZES,
  CREATURE_TYPES,
  type CreatureSize,
  type CreatureType,
  EDITIONS,
  type MonsterFilter,
  MOVEMENT_FILTERS,
  type MovementFilter,
} from '@dnd/domain';
import { RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { monsterFilterFromParams, monsterFilterToParams } from '../monsterFilterParams';
import { toggle, useUrlFilter } from '../useUrlFilter';
import { FilterRow, SearchField } from './CatalogFilters';
import { FilterChip } from './FilterChip';
import { MOVEMENT_FILTER_ICONS } from './movementIcons';

const CODEC = { fromParams: monsterFilterFromParams, toParams: monsterFilterToParams };
const SELECT = 'h-8 rounded-md border bg-background px-2 text-sm text-foreground';
const ANY = '';

export function MonsterFilterBar() {
  const t = useTranslations();
  const { filter, update, pending } = useUrlFilter<MonsterFilter>(CODEC);
  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 sm:p-5" aria-busy={pending}>
      <SearchField
        initial={filter.query ?? ''}
        onSearch={(query) => update({ ...filter, query })}
        label={t('monsters.searchLabel')}
        placeholder={t('monsters.searchPlaceholder')}
      />
      <FilterRow label={t('monsters.filters.edition')}>
        {EDITIONS.map((edition) => (
          <FilterChip
            key={edition}
            pressed={filter.edition === edition}
            onToggle={() => update({ ...filter, edition: filter.edition === edition ? undefined : edition })}
          >
            {t(`editions.${edition}`)}
          </FilterChip>
        ))}
      </FilterRow>
      <FilterRow label={t('monsters.filters.challenge')}>
        <ChallengeSelect
          label={t('monsters.challengeFrom')}
          value={filter.minChallenge}
          onChange={(minChallenge) => update({ ...filter, minChallenge })}
        />
        <ChallengeSelect
          label={t('monsters.challengeTo')}
          value={filter.maxChallenge}
          onChange={(maxChallenge) => update({ ...filter, maxChallenge })}
        />
      </FilterRow>
      <FilterRow label={t('monsters.filters.types')}>
        {sortedByLabel(CREATURE_TYPES, (type) => t(`monsters.types.${type}`)).map((type) => (
          <FilterChip
            key={type}
            pressed={filter.types?.includes(type) ?? false}
            onToggle={() => update({ ...filter, types: toggle<CreatureType>(filter.types, type) })}
          >
            {t(`monsters.types.${type}`)}
          </FilterChip>
        ))}
      </FilterRow>
      <FilterRow label={t('monsters.filters.sizes')}>
        {CREATURE_SIZES.map((size) => (
          <FilterChip
            key={size}
            pressed={filter.sizes?.includes(size) ?? false}
            onToggle={() => update({ ...filter, sizes: toggle<CreatureSize>(filter.sizes, size) })}
          >
            {t(`sizes.${size}`)}
          </FilterChip>
        ))}
      </FilterRow>
      <FilterRow label={t('monsters.filters.movement')}>
        {MOVEMENT_FILTERS.map((movement) => {
          const Icon = MOVEMENT_FILTER_ICONS[movement];
          return (
            <FilterChip
              key={movement}
              pressed={filter.movements?.includes(movement) ?? false}
              onToggle={() => update({ ...filter, movements: toggle<MovementFilter>(filter.movements, movement) })}
            >
              <Icon aria-hidden />
              {t(`monsters.movement.${movement}`)}
            </FilterChip>
          );
        })}
        <Button variant="ghost" size="sm" className="ml-auto text-muted-foreground" onClick={() => update({})}>
          <RotateCcw aria-hidden />
          {t('monsters.reset')}
        </Button>
      </FilterRow>
    </div>
  );
}

function sortedByLabel<T>(values: readonly T[], label: (value: T) => string): T[] {
  return [...values].sort((a, b) => label(a).localeCompare(label(b), 'de'));
}

function ChallengeSelect(props: {
  readonly label: string;
  readonly value: number | undefined;
  readonly onChange: (value: number | undefined) => void;
}) {
  const t = useTranslations('monsters');
  return (
    <label className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
      {props.label}
      <select
        className={SELECT}
        value={props.value === undefined ? ANY : String(props.value)}
        onChange={(event) => props.onChange(event.target.value === ANY ? undefined : Number(event.target.value))}
      >
        <option value={ANY}>{t('anyChallenge')}</option>
        {CHALLENGE_RATINGS.map((rating) => (
          <option key={rating} value={String(rating)}>
            {challengeRatingText(rating)}
          </option>
        ))}
      </select>
    </label>
  );
}
