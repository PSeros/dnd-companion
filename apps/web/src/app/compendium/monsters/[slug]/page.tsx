import type { Metadata } from 'next';
import { MonsterDetail } from '@/features/compendium/components/MonsterDetail';
import { editionFromParams } from '@/features/compendium/editionParam';
import { loadMonster } from '@/features/compendium/loadMonster';
import type { SearchParamValues } from '@/features/compendium/urlParams';

type Props = {
  readonly params: Promise<{ slug: string }>;
  readonly searchParams: Promise<SearchParamValues>;
};

async function load({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  return loadMonster(slug, editionFromParams(query));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await load(props)).entry.name };
}

export default async function MonsterPage(props: Props) {
  return <MonsterDetail view={await load(props)} />;
}
