import type { Metadata } from 'next';
import { SpellDetail } from '@/features/compendium/components/SpellDetail';
import { editionFromParams } from '@/features/compendium/editionParam';
import { loadSpell } from '@/features/compendium/loadSpell';
import type { SearchParamValues } from '@/features/compendium/urlParams';

type Props = {
  readonly params: Promise<{ slug: string }>;
  readonly searchParams: Promise<SearchParamValues>;
};

async function load({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  return loadSpell(slug, editionFromParams(query));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return { title: (await load(props)).entry.name };
}

export default async function SpellPage(props: Props) {
  return <SpellDetail view={await load(props)} backHref="/compendium/spells" />;
}
