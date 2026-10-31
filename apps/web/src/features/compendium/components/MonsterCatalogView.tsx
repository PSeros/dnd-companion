import type { MonsterFilter } from '@dnd/domain';
import { Suspense } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { MonsterFilterBar } from './MonsterFilterBar';
import { MonsterResultList } from './MonsterResultList';

/** Das Bestiarium gibt es nur im globalen Kompendium. */
export async function MonsterCatalogView({ filter }: { readonly filter: MonsterFilter }) {
  const monsters = await serverContainer().useCases.searchMonsters.execute({ filter });
  return (
    <div className="space-y-5">
      <Suspense>
        <MonsterFilterBar />
      </Suspense>
      <MonsterResultList monsters={monsters} />
    </div>
  );
}
