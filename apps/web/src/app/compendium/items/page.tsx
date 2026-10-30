import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { globalScope } from '@/features/compendium/compendiumScope';
import { ItemCatalogView } from '@/features/compendium/components/ItemCatalogView';
import { itemFilterFromParams } from '@/features/compendium/itemFilterParams';
import type { SearchParamValues } from '@/features/compendium/urlParams';

export const metadata: Metadata = { title: 'Schatzkammer' };

export default async function ItemsPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const [t, params, scope] = await Promise.all([getTranslations('items'), searchParams, globalScope()]);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h1>
        <p className="mt-2 text-muted-foreground">{t('subtitle')}</p>
      </div>
      <ItemCatalogView filter={itemFilterFromParams(params)} scope={scope} />
    </div>
  );
}
