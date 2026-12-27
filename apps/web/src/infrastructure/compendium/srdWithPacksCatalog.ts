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

/** Alle Listen eines Paketstands; unveränderlich, deshalb genügt es, sie einmal je Stand zu berechnen. */
interface Catalog extends SrdBase {
  readonly packs: readonly ContentPack[];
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
  private loaded: { readonly revision: string; readonly catalog: Catalog } | undefined;
  private current: Promise<Catalog> | undefined;
  private nextPackCheck = 0;

  constructor(private readonly deps: { readonly store: ContentPackStore; readonly clock: Clock }) {}

  async spells(): Promise<readonly Spell[]> {
    return (await this.upToDate()).spells;
  }

  async features(): Promise<readonly Feature[]> {
    return (await this.upToDate()).features;
  }

  async conditions(): Promise<readonly ConditionRule[]> {
    return (await this.upToDate()).conditions;
  }

  async classes(): Promise<readonly ClassDescription[]> {
    return (await this.upToDate()).classes;
  }

  async species(): Promise<readonly Species[]> {
    return (await this.upToDate()).species;
  }

  async backgrounds(): Promise<readonly Background[]> {
    return (await this.upToDate()).backgrounds;
  }

  async items(): Promise<readonly Item[]> {
    return (await this.upToDate()).items;
  }

  async monsters(): Promise<readonly Monster[]> {
    return (await this.upToDate()).monsters;
  }

  async packs(): Promise<readonly ContentPack[]> {
    return (await this.upToDate()).packs;
  }

  private loadSrd(): Promise<SrdBase> {
    this.srd ??= import('@dnd/content').then(srdBase);
    return this.srd;
  }

  /** Höchstens eine Nachfrage pro Intervall; schlägt sie fehl, fragt die nächste Anfrage erneut. */
  private upToDate(): Promise<Catalog> {
    const now = this.deps.clock.now().getTime();
    if (this.current === undefined || now >= this.nextPackCheck) {
      this.nextPackCheck = now + PACK_REFRESH_MS;
      this.current = this.refresh().catch((error: unknown) => {
        this.nextPackCheck = 0;
        throw error;
      });
    }
    return this.current;
  }

  private async refresh(): Promise<Catalog> {
    const revision = await this.deps.store.revision();
    if (this.loaded?.revision === revision) {
      return this.loaded.catalog;
    }
    const srd = await this.loadSrd();
    const packs = combineContentPacks((await this.deps.store.folders()).map(parseContentPack));
    logProblems([...packs.problems, ...replacementProblems(packs, srd)]);
    const catalog = catalogOf(srd, packs);
    this.loaded = { revision, catalog };
    return catalog;
  }
}

/** Klassen und Zustände können Pakete noch nicht enthalten (siehe docs/content-packs.md). */
function catalogOf(srd: SrdBase, packs: LoadedContentPacks): Catalog {
  const withBaseStats = baseStatsFrom(srd.items);
  return {
    ...srd,
    spells: keepingSpellMechanics(srd.spells, overlayEntries(srd.spells, packs.spells)),
    features: keepingMechanics(srd.features, overlayEntries(srd.features, packs.features)),
    species: overlayEntries(srd.species, packs.species),
    backgrounds: overlayEntries(srd.backgrounds, packs.backgrounds),
    items: overlayEntries(srd.items, { ...packs.items, entries: packs.items.entries.map(withBaseStats) }),
    monsters: overlayEntries(srd.monsters, packs.monsters),
    packs: packs.packs,
  };
}

/** Paketgegenstände mit `base` übernehmen Werte und Gewicht der genannten Waffe oder Rüstung aus dem SRD. */
function baseStatsFrom(srdItems: readonly Item[]): (item: Item) => Item {
  const bases = new Map<string, Item>();
  for (const item of srdItems) {
    for (const key of [item.slug, normalizeSearchText(item.name)]) {
      const baseKey = `${item.edition}:${key}`;
      if (item.rarity === null && !bases.has(baseKey)) {
        bases.set(baseKey, item);
      }
    }
  }
  return (item) => {
    if (item.variant === null || item.weapon !== null || item.armor !== null) {
      return item;
    }
    const base =
      bases.get(`${item.edition}:${item.variant}`) ?? bases.get(`${item.edition}:${normalizeSearchText(item.variant)}`);
    return base === undefined
      ? item
      : { ...item, weapon: base.weapon, armor: base.armor, weight: item.weight ?? base.weight };
  };
}

function logProblems(problems: readonly ContentPackProblem[]) {
  for (const problem of problems) {
    console.warn(`Inhaltspaket: ${problem.file}: ${problem.message}`);
  }
}
