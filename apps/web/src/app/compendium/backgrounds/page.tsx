import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { catalogHref } from '@/features/compendium/compendiumLinks';
import { BackgroundCatalog } from '@/features/compendium/components/CharacterOptionCatalogs';
import { EditionCatalogPage } from '@/features/compendium/components/EditionCatalogPage';
import { editionFromParams } from '@/features/compendium/editionParam';
import type { SearchParamValues } from '@/features/compendium/urlParams';
import { serverContainer } from '@/server/compositionRoot';

export const metadata: Metadata = { title: 'Hintergründe' };

export default async function BackgroundsPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const edition = editionFromParams(await searchParams) ?? '2014';
  const [t, backgrounds] = await Promise.all([
    getTranslations('backgrounds'),
    serverContainer().useCases.listBackgrounds.execute({ edition }),
  ]);
  return (
    <EditionCatalogPage
      title={t('title')}
      subtitle={t('subtitle')}
      edition={edition}
      hrefFor={(target) => catalogHref('background', target)}
    >
      <BackgroundCatalog backgrounds={backgrounds} />
    </EditionCatalogPage>
  );
}
