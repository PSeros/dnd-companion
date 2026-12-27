import type { CompendiumScope } from '@dnd/application';
import type { SpellFilter } from '@dnd/domain';
import { Suspense } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { spellFilterToParams } from '../spellFilterParams';
import { SpellFilterBar } from './SpellFilterBar';
import { SpellResultList } from './SpellResultList';

/** Zauberkatalog für Kompendium und Abenteuer; im Abenteuer gelten dessen Regelversion und Homebrew. */
export async function SpellCatalogView(props: { readonly filter: SpellFilter; readonly scope: CompendiumScope }) {
  const { useCases } = serverContainer();
  const [spells, packs] = await Promise.all([
    useCases.searchSpells.execute(props),
    useCases.listContentPacks.execute(props),
  ]);
  const campaignId = props.scope.campaignId;
  return (
    <div className="space-y-5">
      <Suspense>
        <SpellFilterBar showEdition={campaignId === undefined} packs={packs} />
      </Suspense>
      <SpellResultList
        spells={spells}
        request={{ kind: 'spell', query: spellFilterToParams(props.filter).toString(), campaignId }}
      />
    </div>
  );
}
