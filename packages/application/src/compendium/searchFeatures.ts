import { type Feature, type FeatureFacets, featureFacets, type FeatureFilter, filterFeatures } from '@dnd/domain';
import { type CompendiumDeps, type CompendiumScope, visibleCompendium } from './visibleCompendium';

export type FeatureSummary = Omit<Feature, 'description'>;

/** Für Listen genügt die Fähigkeit ohne Langtext. */
export function featureSummary({ description: _description, ...summary }: Feature): FeatureSummary {
  return summary;
}

export interface FeatureSearchResult {
  readonly features: readonly FeatureSummary[];
  /** Wählbare Völker und Merkmalsgruppen für die Filterleiste */
  readonly facets: FeatureFacets;
}

export class SearchFeatures {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly scope: CompendiumScope;
    readonly filter: FeatureFilter;
  }): Promise<FeatureSearchResult> {
    const { features } = await visibleCompendium(this.deps, input.scope);
    return {
      features: filterFeatures(features, input.filter).map(featureSummary),
      facets: featureFacets(features, input.filter),
    };
  }
}
