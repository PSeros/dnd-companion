import type { Clock, CompendiumCatalog } from '@dnd/application';
import type * as Content from '@dnd/content';
import {
  type Background,
  type ClassDescription,
  type ConditionRule,
  type ContentPack,
  type Feature,
  type Item,
  type Monster,
  normalizeSearchText,
  keepingMechanics,
  keepingSpellMechanics,
  overlayEntries,
  type Species,
  type Spell,
} from '@dnd/domain';
import type { ContentPackStore } from './contentPacks/contentPackStore';
import { combineContentPacks, type LoadedContentPacks, replacementProblems } from './contentPacks/loadContentPacks';
import { type ContentPackProblem, parseContentPack } from './contentPacks/parseContentPack';

/** Das SRD beider Regelversionen – die Basis, über der Inhaltspakete liegen */
export interface SrdBase {
  readonly spells: readonly Spell[];
  readonly features: readonly Feature[];
  readonly conditions: readonly ConditionRule[];
  readonly classes: readonly ClassDescription[];
  readonly species: readonly Species[];
  readonly backgrounds: readonly Background[];
  readonly items: readonly Item[];
  readonly monsters: readonly Monster[];
}

export function srdBase(srd: typeof Content): SrdBase {
  return {
    spells: [...srd.SRD51_SPELLS, ...srd.SRD521_SPELLS],
    features: [...srd.SRD51_FEATURES, ...srd.SRD521_FEATURES],
    conditions: [...srd.SRD51_CONDITIONS, ...srd.SRD521_CONDITIONS],
    classes: [...srd.SRD51_CLASSES, ...srd.SRD521_CLASSES],
    species: [...srd.SRD51_SPECIES, ...srd.SRD521_SPECIES],
    backgrounds: [...srd.SRD51_BACKGROUNDS, ...srd.SRD521_BACKGROUNDS],
    items: [...srd.SRD51_ITEMS, ...srd.SRD521_ITEMS],
    monsters: [...srd.SRD51_MONSTERS, ...srd.SRD521_MONSTERS],
  };
}

interface Catalog {
  readonly srd: SrdBase;
  readonly packs: LoadedContentPacks;
}

/** So lange gelten geladene Pakete, bevor die Datenbank wieder nach einem neuen Stand gefragt wird. */
const PACK_REFRESH_MS = 30_000;

/**
 * Das SRD ist unveränderlich und wird erst beim ersten Zugriff geladen, damit nicht jede Serverroute die großen
 * generierten Datenmodule mitbündelt. Inhaltspakete liegen in der Datenbank; ein neuer Stand (`pnpm content:push`)
 * gilt in jeder Instanz spätestens nach PACK_REFRESH_MS.
 */
export class SrdWithPacksCatalog implements CompendiumCatalog {
  private srd: Promise<SrdBase> | undefined;
  private loadedPacks: { readonly revision: string; readonly packs: LoadedContentPacks } | undefined;
  private currentPacks: Promise<LoadedContentPacks> | undefined;
  private nextPackCheck = 0;

  constructor(private readonly deps: { readonly store: ContentPackStore; readonly clock: Clock }) {}

  async spells(): Promise<readonly Spell[]> {
    const { srd, packs } = await this.load();
    return keepingSpellMechanics(srd.spells, overlayEntries(srd.spells, packs.spells));
  }

  async features(): Promise<readonly Feature[]> {
    const { srd, packs } = await this.load();
    return keepingMechanics(srd.features, overlayEntries(srd.features, packs.features));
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

  async items(): Promise<readonly Item[]> {
    const { srd, packs } = await this.load();
    return overlayEntries(srd.items, {
      ...packs.items,
      entries: packs.items.entries.map((item) => withBaseStats(item, srd.items)),
    });
  }

  /** Monster können Pakete noch nicht enthalten (siehe docs/content-packs.md). */
  async monsters(): Promise<readonly Monster[]> {
    return (await this.load()).srd.monsters;
  }

  async packs(): Promise<readonly ContentPack[]> {
    return (await this.load()).packs.packs;
  }

  private async load(): Promise<Catalog> {
    const [srd, packs] = await Promise.all([this.loadSrd(), this.packsUpToDate()]);
    return { srd, packs };
  }

  private loadSrd(): Promise<SrdBase> {
    this.srd ??= import('@dnd/content').then(srdBase);
    return this.srd;
  }

  /** Höchstens eine Nachfrage pro Intervall; schlägt sie fehl, fragt die nächste Anfrage erneut. */
  private packsUpToDate(): Promise<LoadedContentPacks> {
    const now = this.deps.clock.now().getTime();
    if (this.currentPacks === undefined || now >= this.nextPackCheck) {
      this.nextPackCheck = now + PACK_REFRESH_MS;
      this.currentPacks = this.refreshPacks().catch((error: unknown) => {
        this.nextPackCheck = 0;
        throw error;
      });
    }
    return this.currentPacks;
  }

  private async refreshPacks(): Promise<LoadedContentPacks> {
    const revision = await this.deps.store.revision();
    if (this.loadedPacks?.revision === revision) {
      return this.loadedPacks.packs;
    }
    const packs = combineContentPacks((await this.deps.store.folders()).map(parseContentPack));
    logProblems([...packs.problems, ...replacementProblems(packs, await this.loadSrd())]);
    this.loadedPacks = { revision, packs };
    return packs;
  }
}

/** Paketgegenstände mit `base` übernehmen Werte und Gewicht der genannten Waffe oder Rüstung aus dem SRD. */
function withBaseStats(item: Item, srdItems: readonly Item[]): Item {
  if (item.variant === null || item.weapon !== null || item.armor !== null) {
    return item;
  }
  const wanted = normalizeSearchText(item.variant);
  const base = srdItems.find(
    (candidate) =>
      candidate.edition === item.edition &&
      candidate.rarity === null &&
      (candidate.slug === item.variant || normalizeSearchText(candidate.name) === wanted),
  );
  return base === undefined
    ? item
    : { ...item, weapon: base.weapon, armor: base.armor, weight: item.weight ?? base.weight };
}

function logProblems(problems: readonly ContentPackProblem[]) {
  for (const problem of problems) {
    console.warn(`Inhaltspaket: ${problem.file}: ${problem.message}`);
  }
}
