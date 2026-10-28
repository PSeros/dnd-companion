import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { globalScope } from '@/features/compendium/compendiumScope';
import { SpellCatalogView } from '@/features/compendium/components/SpellCatalogView';
import { type SearchParamValues, spellFilterFromParams } from '@/features/compendium/spellFilterParams';

export const metadata: Metadata = { title: 'Zauber' };

export default async function SpellsPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const [t, params, scope] = await Promise.all([getTranslations('spells'), searchParams, globalScope()]);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h1>
      <SpellCatalogView filter={spellFilterFromParams(params)} scope={scope} />
    </div>
  );
}
