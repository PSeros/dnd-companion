import { EDITIONS } from '@dnd/domain';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { ConditionList } from '@/features/compendium/components/ConditionList';
import { EditionSwitch } from '@/features/compendium/components/EditionSwitch';
import { editionFromParams } from '@/features/compendium/editionParam';
import { SCOPE_PARAM, type SearchParamValues } from '@/features/compendium/urlParams';
import { serverContainer } from '@/server/compositionRoot';

export const metadata: Metadata = { title: 'Zustände' };

export default async function ConditionsPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const edition = editionFromParams(await searchParams) ?? '2014';
  const [t, conditions] = await Promise.all([
    getTranslations('conditions'),
    serverContainer().useCases.listConditions.execute({ edition }),
  ]);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold sm:text-4xl">{t('title')}</h1>
        <p className="mt-2 text-muted-foreground">{t('subtitle')}</p>
      </div>
      <EditionSwitch
        current={edition}
        editions={EDITIONS}
        hrefFor={(target) => `/compendium/conditions?${SCOPE_PARAM.edition}=${target}`}
      />
      <ConditionList conditions={conditions} />
    </div>
  );
}
