import type { CompendiumScope } from '@dnd/application';
import type { FeatureFilter } from '@dnd/domain';
import { Suspense } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { featureFilterToParams } from '../featureFilterParams';
import { FeatureFilterBar } from './FeatureFilterBar';
import { FeatureResultList } from './FeatureResultList';

/** Fähigkeiten-Katalog für Kompendium und Abenteuer; im Abenteuer gelten dessen Regelversion und Homebrew. */
export async function FeatureCatalogView(props: { readonly filter: FeatureFilter; readonly scope: CompendiumScope }) {
  const { useCases } = serverContainer();
  const [{ features, facets }, packs] = await Promise.all([
    useCases.searchFeatures.execute(props),
    useCases.listContentPacks.execute(props),
  ]);
  const campaignId = props.scope.campaignId;
  return (
    <div className="space-y-5">
      <Suspense>
        <FeatureFilterBar showEdition={campaignId === undefined} facets={facets} packs={packs} />
      </Suspense>
      <FeatureResultList
        features={features}
        request={{ kind: 'feature', query: featureFilterToParams(props.filter).toString(), campaignId }}
      />
    </div>
  );
}
