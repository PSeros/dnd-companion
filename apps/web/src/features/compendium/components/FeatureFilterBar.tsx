'use client';

import {
  CHARACTER_CLASSES,
  type CharacterClass,
  type ContentPack,
  FEAT_CATEGORIES,
  type FeatCategory,
  type FeatureFacets,
  FEATURE_KINDS,
  type FeatureFilter,
  type FeatureKind,
} from '@dnd/domain';
import { RotateCcw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { featureFilterFromParams, featureFilterToParams } from '../featureFilterParams';
import { toggle, useUrlFilter } from '../useUrlFilter';
import { FilterRow, ScopeFilterRow, SearchField } from './CatalogFilters';
import { FilterChip } from './FilterChip';

const CODEC = { fromParams: featureFilterFromParams, toParams: featureFilterToParams };

/**
 * `showEdition`: Regelversion wählbar – nur im globalen Kompendium, im Abenteuer steht sie fest.
 * `facets`: Völker und Merkmalsgruppen, die es in den Daten gibt (auch Homebrew); `packs`: Inhaltspakete.
 */
export function FeatureFilterBar(props: {
  readonly showEdition: boolean;
  readonly facets: FeatureFacets;
  readonly packs: readonly ContentPack[];
}) {
  const t = useTranslations();
  const { filter, update, pending } = useUrlFilter<FeatureFilter>(CODEC);
  return (
    <div className="space-y-4 rounded-xl border bg-card p-4 sm:p-5" aria-busy={pending}>
      <SearchField
        initial={filter.query ?? ''}
        onSearch={(query) => update({ ...filter, query })}
        label={t('abilities.searchLabel')}
        placeholder={t('abilities.searchPlaceholder')}
      />
      <ScopeFilterRow filter={filter} showEdition={props.showEdition} packs={props.packs} onChange={update} />
      <FilterRow label={t('abilities.filters.kinds')}>
        {FEATURE_KINDS.map((kind) => (
          <FilterChip
            key={kind}
            pressed={filter.kinds?.includes(kind) ?? false}
            onToggle={() => update({ ...filter, kinds: toggle<FeatureKind>(filter.kinds, kind) })}
          >
            {t(`abilities.kinds.${kind}`)}
          </FilterChip>
        ))}
      </FilterRow>
      <OwnerFilterRows filter={filter} facets={props.facets} onChange={update} />
      <FilterRow label={t('abilities.filters.featCategories')}>
        {FEAT_CATEGORIES.map((category) => (
          <FilterChip
            key={category}
            pressed={filter.featCategories?.includes(category) ?? false}
            onToggle={() =>
              update({ ...filter, featCategories: toggle<FeatCategory>(filter.featCategories, category) })
            }
          >
            {t(`abilities.featCategories.${category}`)}
          </FilterChip>
        ))}
        <Button variant="ghost" size="sm" className="ml-auto text-muted-foreground" onClick={() => update({})}>
          <RotateCcw aria-hidden />
          {t('spells.reset')}
        </Button>
      </FilterRow>
    </div>
  );
}

/** Klasse und Volk; sobald eines gewählt ist, ihre Gruppen (Unterklassen, Optionen wie Anrufungen, Unterarten). */
function OwnerFilterRows(props: {
  readonly filter: FeatureFilter;
  readonly facets: FeatureFacets;
  readonly onChange: (filter: FeatureFilter) => void;
}) {
  const t = useTranslations();
  const { filter, facets, onChange } = props;
  // Gruppen hängen an der Auswahl – eine Gruppe der abgewählten Klasse würde unsichtbar weiterfiltern.
  const changeOwner = (owner: Pick<FeatureFilter, 'classes' | 'species'>) =>
    onChange({ ...filter, ...owner, origins: undefined });
  const showOrigins = facets.origins.length > 1 || (filter.origins?.length ?? 0) > 0;
  return (
    <>
      <FilterRow label={t('abilities.filters.classes')}>
        {CHARACTER_CLASSES.map((characterClass) => (
          <FilterChip
            key={characterClass}
            pressed={filter.classes?.includes(characterClass) ?? false}
            onToggle={() => changeOwner({ classes: toggle<CharacterClass>(filter.classes, characterClass) })}
          >
            {t(`classes.${characterClass}`)}
          </FilterChip>
        ))}
      </FilterRow>
      {facets.species.length > 0 && (
        <FilterRow label={t('abilities.filters.species', { edition: filter.edition ?? 'both' })}>
          {facets.species.map((species) => (
            <FilterChip
              key={species}
              pressed={filter.species?.includes(species) ?? false}
              onToggle={() => changeOwner({ species: toggle(filter.species, species) })}
            >
              {species}
            </FilterChip>
          ))}
        </FilterRow>
      )}
      {showOrigins && (
        <FilterRow label={t('abilities.filters.origins')}>
          {facets.origins.map((origin) => (
            <FilterChip
              key={origin}
              pressed={filter.origins?.includes(origin) ?? false}
              onToggle={() => onChange({ ...filter, origins: toggle(filter.origins, origin) })}
            >
              {origin}
            </FilterChip>
          ))}
        </FilterRow>
      )}
    </>
  );
}
