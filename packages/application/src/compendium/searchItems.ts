import { filterItems, type Item, type ItemFilter } from '@dnd/domain';
import { type CompendiumDeps, type CompendiumScope, visibleCompendium } from './visibleCompendium';

/** Listen brauchen keinen Langtext – der kommt erst mit der Detailseite. */
export type ItemSummary = Omit<Item, 'description'>;

/** Die Schatzkammer: Ausrüstung und magische Gegenstände aus SRD und Inhaltspaketen, mit `scope` auch Homebrew */
export class SearchItems {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly filter: ItemFilter;
    readonly scope?: CompendiumScope;
  }): Promise<readonly ItemSummary[]> {
    return filterItems(await itemsFor(this.deps, input.scope), input.filter).map(itemSummary);
  }
}

/** Ohne Betrachter nur SRD und Pakete, sonst auch sein Homebrew */
export async function itemsFor(deps: CompendiumDeps, scope: CompendiumScope | undefined): Promise<readonly Item[]> {
  return scope === undefined ? deps.catalog.items() : (await visibleCompendium(deps, scope)).items;
}

export function itemSummary({ description: _description, ...summary }: Item): ItemSummary {
  return summary;
}
