'use client';

import {
  type ContentPack,
  MAX_SPELL_LEVEL,
  SPELL_SCHOOLS,
  SPELLCASTING_CLASSES,
  type SpellcastingClass,
  type SpellFilter,
  type SpellSchool,
} from '@dnd/domain';
import { Brain, Flame, RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { spellFilterFromParams, spellFilterToParams } from '../spellFilterParams';
import { toggle, useUrlFilter } from '../useUrlFilter';
import { FilterRow, ScopeFilterRow, SearchField } from './CatalogFilters';
import { FilterChip } from './FilterChip';

const LEVELS = Array.from({ length: MAX_SPELL_LEVEL + 1 }, (_, level) => level);
const CODEC = { fromParams: spellFilterFromParams, toParams: spellFilterToParams };

/** `showEdition`: Regelversion wählbar – nur im globalen Kompendium, im Abenteuer steht sie fest. */
export function SpellFilterBar({
  showEdition,
  packs,
}: {
  readonly showEdition: boolean;
  readonly packs: readonly ContentPack[];
}) {
  const t = useTranslations('spells');
  const { filter, update, pending } = useUrlFilter<SpellFilter>(CODEC);
  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 sm:p-5" aria-busy={pending}>
      <SearchField
        initial={filter.query ?? ''}
        onSearch={(query) => update({ ...filter, query })}
        label={t('searchLabel')}
        placeholder={t('searchPlaceholder')}
      />
      <ScopeFilterRow filter={filter} showEdition={showEdition} packs={packs} onChange={update} />
      <FilterRow label={t('filters.levels')}>
        {LEVELS.map((level) => (
          <FilterChip
            key={level}
            pressed={filter.levels?.includes(level) ?? false}
            onToggle={() => update({ ...filter, levels: toggle(filter.levels, level) })}
          >
            {t('level', { level })}
          </FilterChip>
        ))}
      </FilterRow>
      <FilterRow label={t('filters.schools')}>
        {SPELL_SCHOOLS.map((school) => (
          <FilterChip
            key={school}
            pressed={filter.schools?.includes(school) ?? false}
            onToggle={() => update({ ...filter, schools: toggle<SpellSchool>(filter.schools, school) })}
          >
            {t(`schools.${school}`)}
          </FilterChip>
        ))}
      </FilterRow>
      <FilterRow label={t('filters.classes')}>
        {SPELLCASTING_CLASSES.map((spellcastingClass) => (
          <FilterChip
            key={spellcastingClass}
            pressed={filter.classes?.includes(spellcastingClass) ?? false}
            onToggle={() =>
              update({ ...filter, classes: toggle<SpellcastingClass>(filter.classes, spellcastingClass) })
            }
          >
            {t(`classes.${spellcastingClass}`)}
          </FilterChip>
        ))}
      </FilterRow>
      <FilterRow label={t('filters.flags')}>
        <FilterChip
          pressed={filter.ritual === true}
          onToggle={() => update({ ...filter, ritual: !filter.ritual || undefined })}
        >
          <Flame aria-hidden />
          {t('ritual')}
        </FilterChip>
        <FilterChip
          pressed={filter.concentration === true}
          onToggle={() => update({ ...filter, concentration: !filter.concentration || undefined })}
        >
          <Brain aria-hidden />
          {t('concentration')}
        </FilterChip>
        <Button variant="ghost" size="sm" className="ml-auto text-muted-foreground" onClick={() => update({})}>
          <RotateCcw aria-hidden />
          {t('reset')}
        </Button>
      </FilterRow>
    </div>
  );
}
