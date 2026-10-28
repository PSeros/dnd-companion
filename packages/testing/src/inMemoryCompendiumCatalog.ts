import type { CompendiumCatalog } from '@dnd/application';
import type { ConditionRule, ContentPack, Feature, Spell } from '@dnd/domain';

export class InMemoryCompendiumCatalog implements CompendiumCatalog {
  constructor(
    private readonly content: {
      spells?: readonly Spell[];
      features?: readonly Feature[];
      conditions?: readonly ConditionRule[];
      packs?: readonly ContentPack[];
    } = {},
  ) {}

  async spells(): Promise<readonly Spell[]> {
    return this.content.spells ?? [];
  }

  async features(): Promise<readonly Feature[]> {
    return this.content.features ?? [];
  }

  async conditions(): Promise<readonly ConditionRule[]> {
    return this.content.conditions ?? [];
  }

  async packs(): Promise<readonly ContentPack[]> {
    return this.content.packs ?? [];
  }
}
