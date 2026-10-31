import type { CompendiumCatalog } from '@dnd/application';
import type {
  Background,
  ClassDescription,
  ConditionRule,
  ContentPack,
  Feature,
  Item,
  Monster,
  Species,
  Spell,
} from '@dnd/domain';

export interface CatalogContent {
  readonly spells?: readonly Spell[];
  readonly features?: readonly Feature[];
  readonly conditions?: readonly ConditionRule[];
  readonly classes?: readonly ClassDescription[];
  readonly species?: readonly Species[];
  readonly backgrounds?: readonly Background[];
  readonly items?: readonly Item[];
  readonly monsters?: readonly Monster[];
  readonly packs?: readonly ContentPack[];
}

export class InMemoryCompendiumCatalog implements CompendiumCatalog {
  constructor(private readonly content: CatalogContent = {}) {}

  async spells(): Promise<readonly Spell[]> {
    return this.content.spells ?? [];
  }

  async features(): Promise<readonly Feature[]> {
    return this.content.features ?? [];
  }

  async conditions(): Promise<readonly ConditionRule[]> {
    return this.content.conditions ?? [];
  }

  async classes(): Promise<readonly ClassDescription[]> {
    return this.content.classes ?? [];
  }

  async species(): Promise<readonly Species[]> {
    return this.content.species ?? [];
  }

  async backgrounds(): Promise<readonly Background[]> {
    return this.content.backgrounds ?? [];
  }

  async items(): Promise<readonly Item[]> {
    return this.content.items ?? [];
  }

  async monsters(): Promise<readonly Monster[]> {
    return this.content.monsters ?? [];
  }

  async packs(): Promise<readonly ContentPack[]> {
    return this.content.packs ?? [];
  }
}
