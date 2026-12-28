import { EDITIONS, HOMEBREW_KINDS, type HomebrewKind } from '@dnd/domain';
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/components/link/Link';
import { getTranslations } from 'next-intl/server';
import { EditionSwitch } from '@/features/compendium/components/EditionSwitch';
import { editionFromParams } from '@/features/compendium/editionParam';
import { firstParam, SCOPE_PARAM, type SearchParamValues } from '@/features/compendium/urlParams';
import { createHomebrewItemAction } from '@/features/homebrew/actions';
import { HomebrewForm } from '@/features/homebrew/components/HomebrewForm';
import { CreatureEditor } from '@/features/homebrew/creatures/CreatureEditor';
import { createHomebrewCreatureAction } from '@/features/homebrew/creatures/creatureActions';
import { loadCreatureOptions } from '@/features/homebrew/creatures/loadCreatureOptions';
import { loadMechanicsOptions, loadNameOptions } from '@/features/homebrew/mechanics/loadMechanicsOptions';
import { ItemEditor } from '@/features/items/editor/ItemEditor';
import { loadItemTemplates } from '@/features/items/loadItemTemplates';

export const metadata: Metadata = { title: 'Neues Homebrew' };

const KIND_PARAM = 'art';

export default async function NewHomebrewPage({ searchParams }: { readonly searchParams: Promise<SearchParamValues> }) {
  const params = await searchParams;
  const kind = kindFromParam(firstParam(params[KIND_PARAM]));
  const edition = editionFromParams(params) ?? '2014';
  const t = await getTranslations('homebrew');
  const editionSwitch = (
    <EditionSwitch
      current={edition}
      editions={EDITIONS}
      hrefFor={(target) => `/homebrew/new?${KIND_PARAM}=${kind}&${SCOPE_PARAM.edition}=${target}`}
    />
  );
  if (kind === 'item') {
    return (
      <div className="space-y-6">
        {editionSwitch}
        <ItemEditor
          key={edition}
          eyebrow={t('title')}
          initial={null}
          edition={edition}
          templates={await loadItemTemplates(edition)}
          options={await loadNameOptions(edition)}
          copies
          cancelHref="/homebrew"
          save={createHomebrewItemAction.bind(null, edition)}
        />
      </div>
    );
  }
  if (kind === 'creature') {
    return (
      <div className="space-y-6">
        {editionSwitch}
        <CreatureEditor
          key={edition}
          eyebrow={t('title')}
          initial={null}
          edition={edition}
          options={await loadCreatureOptions(edition)}
          save={createHomebrewCreatureAction.bind(null, edition)}
        />
      </div>
    );
  }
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
      {editionSwitch}
      <HomebrewForm
        key={`${kind}-${edition}`}
        target={{ mode: 'create', kind, edition }}
        mechanicsOptions={await loadMechanicsOptions(edition)}
      />
    </div>
  );
}

function kindFromParam(value: string | undefined): HomebrewKind {
  return HOMEBREW_KINDS.find((kind) => kind === value) ?? 'spell';
}
