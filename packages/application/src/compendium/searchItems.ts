import { filterItems, type Item, type ItemFilter } from '@dnd/domain';
import { type CompendiumDeps, type CompendiumScope, visibleItems } from './visibleCompendium';

/** Listen brauchen keinen Langtext – der kommt erst mit der Detailseite. */
export type ItemSummary = Omit<Item, 'description'>;

/** Die Schatzkammer: Ausrüstung und magische Gegenstände aus SRD und Inhaltspaketen, mit `scope` auch Homebrew */
export class SearchItems {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly filter: ItemFilter;
    readonly scope?: CompendiumScope;
  }): Promise<readonly ItemSummary[]> {
    const items =
      input.scope === undefined ? await this.deps.catalog.items() : await visibleItems(this.deps, input.scope);
    return filterItems(items, input.filter).map(itemSummary);
  }
}

export function itemSummary({ description: _description, ...summary }: Item): ItemSummary {
  return summary;
}
