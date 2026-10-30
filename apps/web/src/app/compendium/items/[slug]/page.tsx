import type { Metadata } from 'next';
import { ItemDetail } from '@/features/compendium/components/ItemDetail';
import { editionFromParams } from '@/features/compendium/editionParam';
import { loadItem } from '@/features/compendium/loadItem';
import type { SearchParamValues } from '@/features/compendium/urlParams';

type Props = {
  readonly params: Promise<{ slug: string }>;
  readonly searchParams: Promise<SearchParamValues>;
};

async function load({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  return loadItem(slug, editionFromParams(query));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await load(props)).entry.name };
}

export default async function ItemPage(props: Props) {
  return <ItemDetail view={await load(props)} />;
}
