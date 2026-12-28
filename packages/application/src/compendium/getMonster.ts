import type { Edition, Monster } from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';
import {
  type CompendiumDeps,
  type CompendiumEntryView,
  type CompendiumScope,
  monstersFor,
  pickEdition,
} from './visibleCompendium';

export class GetMonster {
  constructor(private readonly deps: CompendiumDeps) {}

  /** Mit `scope` auch Homebrew-Kreaturen, die der Betrachter sehen darf */
  async execute(input: {
    readonly slug: string;
    readonly edition?: Edition;
    readonly scope?: CompendiumScope;
  }): Promise<CompendiumEntryView<Monster>> {
    const [monsters, packs] = await Promise.all([monstersFor(this.deps, input.scope), this.deps.catalog.packs()]);
    const view = pickEdition(monsters, input, packs);
    if (view === null) {
      throw new CompendiumEntryNotFoundError('monster', input.slug);
    }
    return view;
  }
}
