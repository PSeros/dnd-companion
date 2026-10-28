import type { ConditionRule, Edition } from '@dnd/domain';
import type { CompendiumCatalog } from '../ports/compendiumCatalog';

export class ListConditions {
  constructor(private readonly deps: { catalog: CompendiumCatalog }) {}

  async execute(input: { readonly edition?: Edition }): Promise<readonly ConditionRule[]> {
    const conditions = await this.deps.catalog.conditions();
    return conditions
      .filter((condition) => input.edition === undefined || condition.edition === input.edition)
      .sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }
}
