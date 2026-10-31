import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { MonsterCatalogView } from '@/features/compendium/components/MonsterCatalogView';
import { monsterFilterFromParams } from '@/features/compendium/monsterFilterParams';
import type { SearchParamValues } from '@/features/compendium/urlParams';

export const metadata: Metadata = { title: 'Bestiarium' };

export default async function MonstersPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const [t, params] = await Promise.all([getTranslations('monsters'), searchParams]);
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h1>
      <MonsterCatalogView filter={monsterFilterFromParams(params)} />
    </div>
  );
}
