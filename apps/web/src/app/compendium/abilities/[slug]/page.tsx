import type { Metadata } from 'next';
import { FeatureDetail } from '@/features/compendium/components/FeatureDetail';
import { editionFromParams } from '@/features/compendium/editionParam';
import { loadFeature } from '@/features/compendium/loadFeature';
import type { SearchParamValues } from '@/features/compendium/urlParams';

type Props = {
  readonly params: Promise<{ slug: string }>;
  readonly searchParams: Promise<SearchParamValues>;
};

async function load({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  return loadFeature(slug, editionFromParams(query));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await load(props)).entry.name };
}

export default async function AbilityPage(props: Props) {
  return <FeatureDetail view={await load(props)} backHref="/compendium/abilities" />;
}
