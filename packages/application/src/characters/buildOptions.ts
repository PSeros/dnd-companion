import { type BuildCatalog, classGroupsOf, type Edition, type Feature, type UserId } from '@dnd/domain';
import { type CompendiumDeps, visibleCompendium } from '../compendium/visibleCompendium';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';

/** Woraus ein Charakter einer Regelversion gebaut werden kann */
export interface BuildOptions {
  readonly edition: Edition;
  readonly catalog: BuildCatalog;
  /** Unterklassen je Klasse (Kennung der Klasse), auch aus Paketen und eigenem Homebrew */
  readonly subclasses: Readonly<Record<string, readonly string[]>>;
}

export class ListBuildOptions {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: { readonly viewerId: UserId; readonly edition: Edition }): Promise<BuildOptions> {
    const [catalog, { features }] = await Promise.all([
      buildCatalogFor(this.deps.catalog, input.edition),
      visibleCompendium(this.deps, { viewerId: input.viewerId }),
    ]);
    return buildOptionsOf(catalog, { edition: input.edition, features });
  }
}

export function buildOptionsOf(
  catalog: BuildCatalog,
  input: { readonly edition: Edition; readonly features: readonly Feature[] },
): BuildOptions {
  const subclasses = Object.fromEntries(
    catalog.classes.map((entry) => [entry.id, classGroupsOf(input.features, entry).subclasses]),
  );
  return { edition: input.edition, catalog, subclasses };
}

/**
 * Klassen, Völker, Hintergründe und Merkmale einer Regelversion, alphabetisch – gegen sie wird ein Aufbau aufgelöst.
 * Merkmale kommen aus SRD und Paketen; Homebrew-Fähigkeiten haben keine Wahl und keine Wirkung.
 */
export async function buildCatalogFor(catalog: CompendiumCatalog, edition: Edition): Promise<BuildCatalog> {
  const [classes, species, backgrounds, features] = await Promise.all([
    catalog.classes(),
    catalog.species(),
    catalog.backgrounds(),
    catalog.features(),
  ]);
  const inEdition = <T extends { readonly edition: Edition; readonly name: string }>(entries: readonly T[]) =>
    entries.filter((entry) => entry.edition === edition).sort((a, b) => a.name.localeCompare(b.name, 'de'));
  return {
    classes: inEdition(classes),
    species: inEdition(species),
    backgrounds: inEdition(backgrounds),
    features: features.filter((feature) => feature.edition === edition),
  };
}
