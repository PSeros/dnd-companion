import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { catalogHref } from '@/features/compendium/compendiumLinks';
import { SpeciesCatalog } from '@/features/compendium/components/CharacterOptionCatalogs';
import { EditionCatalogPage } from '@/features/compendium/components/EditionCatalogPage';
import { editionFromParams } from '@/features/compendium/editionParam';
import type { SearchParamValues } from '@/features/compendium/urlParams';
import { serverContainer } from '@/server/compositionRoot';

export const metadata: Metadata = { title: 'Völker & Spezies' };

export default async function SpeciesPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const edition = editionFromParams(await searchParams) ?? '2014';
  const [t, species] = await Promise.all([
    getTranslations('species'),
    serverContainer().useCases.listSpecies.execute({ edition }),
  ]);
  return (
    <EditionCatalogPage
      title={t('title')}
      subtitle={t('subtitle')}
      edition={edition}
      hrefFor={(target) => catalogHref('species', target)}
    >
      <SpeciesCatalog species={species} />
    </EditionCatalogPage>
  );
}
