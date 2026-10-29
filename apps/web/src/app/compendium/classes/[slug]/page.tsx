import type { Metadata } from 'next';
import { ClassDetail } from '@/features/compendium/components/ClassDetail';
import { editionFromParams } from '@/features/compendium/editionParam';
import { loadClass } from '@/features/compendium/loadCharacterOption';
import type { SearchParamValues } from '@/features/compendium/urlParams';

type Props = {
  readonly params: Promise<{ slug: string }>;
  readonly searchParams: Promise<SearchParamValues>;
};

async function load({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  return loadClass(slug, editionFromParams(query));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await load(props)).entry.name };
}

export default async function ClassPage(props: Props) {
  return <ClassDetail view={await load(props)} />;
}
