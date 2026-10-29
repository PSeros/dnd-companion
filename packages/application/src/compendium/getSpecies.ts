import { type Edition, type Feature, type Species, speciesTraitsOf, subspeciesOf } from '@dnd/domain';
import { CompendiumEntryNotFoundError } from '../errors';
import {
  type CompendiumDeps,
  type CompendiumEntryView,
  type CompendiumScope,
  inEdition,
  pickEdition,
  visibleCompendium,
} from './visibleCompendium';

export interface SpeciesWithTraits {
  readonly entry: Species;
  readonly traits: readonly Feature[];
}

export interface SpeciesView extends CompendiumEntryView<Species> {
  readonly traits: readonly Feature[];
  /** Das Volk einer Unterart; null bei Völkern und Spezies */
  readonly parent: Species | null;
  readonly subspecies: readonly SpeciesWithTraits[];
}

export class GetSpecies {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly scope: CompendiumScope;
    readonly slug: string;
    readonly edition?: Edition;
  }): Promise<SpeciesView> {
    const [visible, all, packs] = await Promise.all([
      visibleCompendium(this.deps, input.scope),
      this.deps.catalog.species(),
      this.deps.catalog.packs(),
    ]);
    const species = inEdition(all, visible.edition);
    const view = pickEdition(species, input, packs);
    if (view === null) {
      throw new CompendiumEntryNotFoundError('species', input.slug);
    }
    const { entry } = view;
    const traitsOf = (owner: Species) => speciesTraitsOf(visible.features, owner);
    return {
      ...view,
      traits: traitsOf(entry),
      parent:
        species.find((candidate) => candidate.name === entry.parent && candidate.edition === entry.edition) ?? null,
      subspecies: subspeciesOf(species, entry).map((child) => ({ entry: child, traits: traitsOf(child) })),
    };
  }
}
