import type { MonsterFilter } from '@dnd/domain';
import { Suspense } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { monsterFilterToParams } from '../monsterFilterParams';
import { globalScope } from '../compendiumScope';
import { MonsterFilterBar } from './MonsterFilterBar';
import { MonsterResultList } from './MonsterResultList';

/** Das Bestiarium gibt es nur im globalen Kompendium, samt eigenem und geteiltem Homebrew. */
export async function MonsterCatalogView({ filter }: { readonly filter: MonsterFilter }) {
  const { searchMonsters, listContentPacks } = serverContainer().useCases;
  const scope = await globalScope();
  const [monsters, packs] = await Promise.all([
    searchMonsters.execute({ scope, filter }),
    listContentPacks.execute({ scope }),
  ]);
  return (
    <div className="space-y-5">
      <Suspense>
        <MonsterFilterBar packs={packs} />
      </Suspense>
      <MonsterResultList
        monsters={monsters}
        request={{ kind: 'monster', query: monsterFilterToParams(filter).toString() }}
      />
    </div>
  );
}
