import type { Metadata } from 'next';
import { SpeciesDetail } from '@/features/compendium/components/SpeciesDetail';
import { editionFromParams } from '@/features/compendium/editionParam';
import { loadSpecies } from '@/features/compendium/loadCharacterOption';
import type { SearchParamValues } from '@/features/compendium/urlParams';

type Props = {
  readonly params: Promise<{ slug: string }>;
  readonly searchParams: Promise<SearchParamValues>;
};

async function load({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  return loadSpecies(slug, editionFromParams(query));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await load(props)).entry.name };
}

export default async function SpeciesEntryPage(props: Props) {
  return <SpeciesDetail view={await load(props)} />;
}
