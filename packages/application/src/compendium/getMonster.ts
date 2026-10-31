import type { Edition, Monster } from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';
import { type CompendiumDeps, type CompendiumEntryView, pickEdition } from './visibleCompendium';

export class GetMonster {
  constructor(private readonly deps: Pick<CompendiumDeps, 'catalog'>) {}

  async execute(input: { readonly slug: string; readonly edition?: Edition }): Promise<CompendiumEntryView<Monster>> {
    const [monsters, packs] = await Promise.all([this.deps.catalog.monsters(), this.deps.catalog.packs()]);
    const view = pickEdition(monsters, input, packs);
    if (view === null) {
      throw new CompendiumEntryNotFoundError('monster', input.slug);
    }
    return view;
  }
}
