import { filterItems, type Item, type ItemFilter } from '@dnd/domain';
import type { CompendiumDeps } from './visibleCompendium';

/** Listen brauchen keinen Langtext – der kommt erst mit der Detailseite. */
export type ItemSummary = Omit<Item, 'description'>;

/** Die Schatzkammer: Ausrüstung und magische Gegenstände aus SRD und Inhaltspaketen */
export class SearchItems {
  constructor(private readonly deps: Pick<CompendiumDeps, 'catalog'>) {}

  async execute(input: { readonly filter: ItemFilter }): Promise<readonly ItemSummary[]> {
    const items = await this.deps.catalog.items();
    return filterItems(items, input.filter).map(itemSummary);
  }
}

export function itemSummary({ description: _description, ...summary }: Item): ItemSummary {
  return summary;
}
