import type { CompendiumCatalog } from '@dnd/application';
import type * as Content from '@dnd/content';
import {
  type Background,
  type ClassDescription,
  type ConditionRule,
  type ContentPack,
  type Feature,
  overlayEntries,
  type Species,
  type Spell,
} from '@dnd/domain';
import type { ContentPackProblem } from './contentPacks/parseContentPack';
import {
  type LoadedContentPacks,
  loadContentPacks,
  NO_CONTENT_PACKS,
  replacementProblems,
} from './contentPacks/loadContentPacks';

/** Das SRD beider Regelversionen – die Basis, über der Inhaltspakete liegen */
export interface SrdBase {
  readonly spells: readonly Spell[];
  readonly features: readonly Feature[];
  readonly conditions: readonly ConditionRule[];
  readonly classes: readonly ClassDescription[];
  readonly species: readonly Species[];
  readonly backgrounds: readonly Background[];
}

export function srdBase(srd: typeof Content): SrdBase {
  return {
    spells: [...srd.SRD51_SPELLS, ...srd.SRD521_SPELLS],
    features: [...srd.SRD51_FEATURES, ...srd.SRD521_FEATURES],
    conditions: [...srd.SRD51_CONDITIONS, ...srd.SRD521_CONDITIONS],
    classes: [...srd.SRD51_CLASSES, ...srd.SRD521_CLASSES],
    species: [...srd.SRD51_SPECIES, ...srd.SRD521_SPECIES],
    backgrounds: [...srd.SRD51_BACKGROUNDS, ...srd.SRD521_BACKGROUNDS],
  };
}

interface Catalog {
  readonly srd: SrdBase;
  readonly packs: LoadedContentPacks;
}

/**
 * SRD-Inhalte und Inhaltspakete sind unveränderlich. Sie werden erst beim ersten Zugriff geladen, damit nicht jede
 * Serverroute die großen generierten Datenmodule mitbündelt; neue Pakete gelten nach einem Neustart.
 */
export class StaticCompendiumCatalog implements CompendiumCatalog {
  private catalog: Promise<Catalog> | undefined;

  /** `packsDir`: Ordner mit Inhaltspaketen (siehe docs/content-packs.md); ohne Angabe nur das SRD */
  constructor(private readonly packsDir?: string) {}

  async spells(): Promise<readonly Spell[]> {
    const { srd, packs } = await this.load();
    return overlayEntries(srd.spells, packs.spells);
  }

  async features(): Promise<readonly Feature[]> {
    const { srd, packs } = await this.load();
    return overlayEntries(srd.features, packs.features);
  }

  async conditions(): Promise<readonly ConditionRule[]> {
    return (await this.load()).srd.conditions;
  }

  /** Neue Klassen können Pakete noch nicht enthalten (siehe docs/content-packs.md). */
  async classes(): Promise<readonly ClassDescription[]> {
    return (await this.load()).srd.classes;
  }

  async species(): Promise<readonly Species[]> {
    const { srd, packs } = await this.load();
    return overlayEntries(srd.species, packs.species);
  }

  async backgrounds(): Promise<readonly Background[]> {
    const { srd, packs } = await this.load();
    return overlayEntries(srd.backgrounds, packs.backgrounds);
  }

  async packs(): Promise<readonly ContentPack[]> {
    return (await this.load()).packs.packs;
  }

  private load(): Promise<Catalog> {
    this.catalog ??= Promise.all([import('@dnd/content'), this.loadPacks()]).then(([content, packs]) => {
      const srd = srdBase(content);
      logProblems([...packs.problems, ...replacementProblems(packs, srd)]);
      return { srd, packs };
    });
    return this.catalog;
  }

  private loadPacks(): Promise<LoadedContentPacks> {
    return this.packsDir === undefined ? Promise.resolve(NO_CONTENT_PACKS) : loadContentPacks(this.packsDir);
  }
}

function logProblems(problems: readonly ContentPackProblem[]) {
  for (const problem of problems) {
    console.warn(`Inhaltspaket: ${problem.file}: ${problem.message}`);
  }
}
