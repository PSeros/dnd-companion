import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { catalogHref } from '@/features/compendium/compendiumLinks';
import { ClassCatalog } from '@/features/compendium/components/CharacterOptionCatalogs';
import { EditionCatalogPage } from '@/features/compendium/components/EditionCatalogPage';
import { editionFromParams } from '@/features/compendium/editionParam';
import type { SearchParamValues } from '@/features/compendium/urlParams';
import { serverContainer } from '@/server/compositionRoot';

export const metadata: Metadata = { title: 'Klassen' };

export default async function ClassesPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const edition = editionFromParams(await searchParams) ?? '2014';
  const [t, classes] = await Promise.all([
    getTranslations('characterClasses'),
    serverContainer().useCases.listClasses.execute({ edition }),
  ]);
  return (
    <EditionCatalogPage
      title={t('title')}
      subtitle={t('subtitle')}
      edition={edition}
      hrefFor={(target) => catalogHref('class', target)}
    >
      <ClassCatalog classes={classes} />
    </EditionCatalogPage>
  );
}
