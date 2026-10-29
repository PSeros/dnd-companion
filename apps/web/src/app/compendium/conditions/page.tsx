import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ConditionList } from '@/features/compendium/components/ConditionList';
import { EditionCatalogPage } from '@/features/compendium/components/EditionCatalogPage';
import { editionFromParams } from '@/features/compendium/editionParam';
import { SCOPE_PARAM, type SearchParamValues } from '@/features/compendium/urlParams';
import { serverContainer } from '@/server/compositionRoot';

export const metadata: Metadata = { title: 'Zustände' };

export default async function ConditionsPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const edition = editionFromParams(await searchParams) ?? '2014';
  const [t, conditions] = await Promise.all([
    getTranslations('conditions'),
    serverContainer().useCases.listConditions.execute({ edition }),
  ]);
  return (
    <EditionCatalogPage
      title={t('title')}
      subtitle={t('subtitle')}
      edition={edition}
      hrefFor={(target) => `/compendium/conditions?${SCOPE_PARAM.edition}=${target}`}
    >
      <ConditionList conditions={conditions} />
    </EditionCatalogPage>
  );
}
