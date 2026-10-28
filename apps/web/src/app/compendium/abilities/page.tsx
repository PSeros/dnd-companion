import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { globalScope } from '@/features/compendium/compendiumScope';
import { FeatureCatalogView } from '@/features/compendium/components/FeatureCatalogView';
import { featureFilterFromParams } from '@/features/compendium/featureFilterParams';
import type { SearchParamValues } from '@/features/compendium/urlParams';

export const metadata: Metadata = { title: 'Fähigkeiten' };

export default async function AbilitiesPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const [t, params, scope] = await Promise.all([getTranslations('abilities'), searchParams, globalScope()]);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h1>
        <p className="mt-2 text-muted-foreground">{t('subtitle')}</p>
      </div>
      <FeatureCatalogView filter={featureFilterFromParams(params)} scope={scope} />
    </div>
  );
}
