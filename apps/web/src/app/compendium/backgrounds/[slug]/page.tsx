import type { Metadata } from 'next';
import { BackgroundDetail } from '@/features/compendium/components/BackgroundDetail';
import { editionFromParams } from '@/features/compendium/editionParam';
import { loadBackground } from '@/features/compendium/loadCharacterOption';
import type { SearchParamValues } from '@/features/compendium/urlParams';

type Props = {
  readonly params: Promise<{ slug: string }>;
  readonly searchParams: Promise<SearchParamValues>;
};

async function load({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  return loadBackground(slug, editionFromParams(query));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await load(props)).entry.name };
}

export default async function BackgroundPage(props: Props) {
  return <BackgroundDetail view={await load(props)} />;
}
