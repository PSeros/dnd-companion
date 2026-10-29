import type { Background, ClassDescription, Edition, Species } from '@dnd/domain';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';

type CatalogDeps = { readonly catalog: CompendiumCatalog };

/** Klassen einer Regelversion (ohne Angabe: beider), alphabetisch */
export class ListClasses {
  constructor(private readonly deps: CatalogDeps) {}

  async execute(input: { readonly edition?: Edition }): Promise<readonly ClassDescription[]> {
    return byName(await this.deps.catalog.classes(), input.edition);
  }
}

/** Völker bzw. Spezies samt Unterarten einer Regelversion, alphabetisch */
export class ListSpecies {
  constructor(private readonly deps: CatalogDeps) {}

  async execute(input: { readonly edition?: Edition }): Promise<readonly Species[]> {
    return byName(await this.deps.catalog.species(), input.edition);
  }
}

/** Hintergründe einer Regelversion, alphabetisch */
export class ListBackgrounds {
  constructor(private readonly deps: CatalogDeps) {}

  async execute(input: { readonly edition?: Edition }): Promise<readonly Background[]> {
    return byName(await this.deps.catalog.backgrounds(), input.edition);
  }
}

function byName<T extends { readonly edition: Edition; readonly name: string }>(
  entries: readonly T[],
  edition: Edition | undefined,
): T[] {
  return entries
    .filter((entry) => edition === undefined || entry.edition === edition)
    .sort((a, b) => a.name.localeCompare(b.name, 'de'));
}
