import type { CompendiumScope } from '@dnd/application';
import type { ItemFilter } from '@dnd/domain';
import { Suspense } from 'react';
import { serverContainer } from '@/server/compositionRoot';
import { itemFilterToParams } from '../itemFilterParams';
import { ItemFilterBar } from './ItemFilterBar';
import { ItemResultList } from './ItemResultList';

/** Die Schatzkammer gibt es nur im globalen Kompendium, samt eigenem und geteiltem Homebrew; die Pakete braucht der Quellenfilter. */
export async function ItemCatalogView(props: { readonly filter: ItemFilter; readonly scope: CompendiumScope }) {
  const { useCases } = serverContainer();
  const [items, packs] = await Promise.all([
    useCases.searchItems.execute({ filter: props.filter, scope: props.scope }),
    useCases.listContentPacks.execute({ scope: props.scope }),
  ]);
  return (
    <div className="space-y-5">
      <Suspense>
        <ItemFilterBar packs={packs} />
      </Suspense>
      <ItemResultList items={items} request={{ kind: 'item', query: itemFilterToParams(props.filter).toString() }} />
    </div>
  );
}
