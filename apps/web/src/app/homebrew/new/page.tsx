import { EDITIONS, type HomebrewKind } from '@dnd/domain';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { EditionSwitch } from '@/features/compendium/components/EditionSwitch';
import { editionFromParams } from '@/features/compendium/editionParam';
import { firstParam, SCOPE_PARAM, type SearchParamValues } from '@/features/compendium/urlParams';
import { HomebrewForm } from '@/features/homebrew/components/HomebrewForm';

export const metadata: Metadata = { title: 'Neues Homebrew' };

const KIND_PARAM = 'art';

export default async function NewHomebrewPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const params = await searchParams;
  const kind: HomebrewKind = firstParam(params[KIND_PARAM]) === 'feature' ? 'feature' : 'spell';
  const edition = editionFromParams(params) ?? '2014';
  const t = await getTranslations('homebrew');
  return (
    <div className="space-y-6">
      <Link
        href="/homebrew"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t('back')}
      </Link>
      <div>
        <h1 className="text-3xl font-semibold sm:text-4xl">{kind === 'spell' ? t('newSpell') : t('newFeature')}</h1>
        <p className="mt-2 text-muted-foreground">{t('editionHint')}</p>
      </div>
      <EditionSwitch
        current={edition}
        editions={EDITIONS}
        hrefFor={(target) => `/homebrew/new?${KIND_PARAM}=${kind}&${SCOPE_PARAM.edition}=${target}`}
      />
      <HomebrewForm key={`${kind}-${edition}`} target={{ mode: 'create', kind, edition }} />
    </div>
  );
}
