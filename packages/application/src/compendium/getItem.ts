import type { Edition, Item } from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';
import {
  type CompendiumDeps,
  type CompendiumEntryView,
  type CompendiumScope,
  pickEdition,
  visibleItems,
} from './visibleCompendium';

export interface ItemView extends CompendiumEntryView<Item> {
  /** Inhalt eines Ausrüstungspakets mit Namen; leer bei allen anderen */
  readonly contents: readonly { readonly slug: string; readonly name: string; readonly quantity: number }[];
}

export class GetItem {
  constructor(private readonly deps: CompendiumDeps) {}

  /** Mit `scope` auch Homebrew-Gegenstände, die der Betrachter sehen darf */
  async execute(input: {
    readonly slug: string;
    readonly edition?: Edition;
    readonly scope?: CompendiumScope;
  }): Promise<ItemView> {
    const [items, packs] = await Promise.all([
      input.scope === undefined ? this.deps.catalog.items() : visibleItems(this.deps, input.scope),
      this.deps.catalog.packs(),
    ]);
    const view = pickEdition(items, input, packs);
    if (view === null) {
      throw new CompendiumEntryNotFoundError('item', input.slug);
    }
    return { ...view, contents: contentsOf(view.entry, items) };
  }
}

function contentsOf(pack: Item, items: readonly Item[]): ItemView['contents'] {
  return pack.contents.map(({ slug, quantity }) => {
    const item = items.find((candidate) => candidate.slug === slug && candidate.source === pack.source);
    return { slug, name: item?.name ?? slug, quantity };
  });
}
