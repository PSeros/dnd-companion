import type { Edition, Feature } from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';
import {
  type CompendiumDeps,
  type CompendiumEntryView,
  type CompendiumScope,
  pickEdition,
  visibleCompendium,
} from './visibleCompendium';

export class GetFeature {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly scope: CompendiumScope;
    readonly slug: string;
    readonly edition?: Edition;
  }): Promise<CompendiumEntryView<Feature>> {
    const [{ features }, packs] = await Promise.all([
      visibleCompendium(this.deps, input.scope),
      this.deps.catalog.packs(),
    ]);
    const view = pickEdition(features, input, packs);
    if (view === null) {
      throw new CompendiumEntryNotFoundError('feature', input.slug);
    }
    return view;
  }
}
