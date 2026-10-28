import { filterSpells, type Spell, type SpellFilter } from '@dnd/domain';
import { type CompendiumDeps, type CompendiumScope, visibleCompendium } from './visibleCompendium';

/** Listen brauchen keinen Langtext – der kommt erst mit Detailseite oder Tooltip. */
export type SpellSummary = Omit<Spell, 'description' | 'higherLevels'>;

export class SearchSpells {
  constructor(private readonly deps: CompendiumDeps) {}

  async execute(input: {
    readonly scope: CompendiumScope;
    readonly filter: SpellFilter;
  }): Promise<readonly SpellSummary[]> {
    const { spells } = await visibleCompendium(this.deps, input.scope);
    return filterSpells(spells, input.filter).map(
      ({ description: _description, higherLevels: _higherLevels, ...summary }) => summary,
    );
  }
}
