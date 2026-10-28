import type { Edition, Spell } from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';
import {
  type CompendiumDeps,
  type CompendiumEntryView,
  type CompendiumScope,
  pickEdition,
  visibleCompendium,
} from './visibleCompendium';

export class GetSpell {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly scope: CompendiumScope;
    readonly slug: string;
    readonly edition?: Edition;
  }): Promise<CompendiumEntryView<Spell>> {
    const [{ spells }, packs] = await Promise.all([
      visibleCompendium(this.deps, input.scope),
      this.deps.catalog.packs(),
    ]);
    const view = pickEdition(spells, input, packs);
    if (view === null) {
      throw new CompendiumEntryNotFoundError('spell', input.slug);
    }
    return view;
  }
}
