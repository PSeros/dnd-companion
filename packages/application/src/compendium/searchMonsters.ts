import { filterMonsters, type Monster, type MonsterFilter } from '@dnd/domain';
import type { CompendiumDeps } from './visibleCompendium';

/** Was die Liste des Bestiariums zeigt – der Wertekasten kommt erst mit der Detailseite. */
export type MonsterSummary = Pick<
  Monster,
  | 'id'
  | 'slug'
  | 'source'
  | 'edition'
  | 'name'
  | 'typeText'
  | 'sizes'
  | 'type'
  | 'tags'
  | 'swarmOf'
  | 'armorClass'
  | 'hitPoints'
  | 'speeds'
  | 'hover'
  | 'challengeRating'
>;

export class SearchMonsters {
  constructor(private readonly deps: Pick<CompendiumDeps, 'catalog'>) {}

  async execute(input: { readonly filter: MonsterFilter }): Promise<readonly MonsterSummary[]> {
    const monsters = await this.deps.catalog.monsters();
    return filterMonsters(monsters, input.filter).map(monsterSummary);
  }
}

export function monsterSummary(monster: Monster): MonsterSummary {
  return {
    id: monster.id,
    slug: monster.slug,
    source: monster.source,
    edition: monster.edition,
    name: monster.name,
    typeText: monster.typeText,
    sizes: monster.sizes,
    type: monster.type,
    tags: monster.tags,
    swarmOf: monster.swarmOf,
    armorClass: monster.armorClass,
    hitPoints: monster.hitPoints,
    speeds: monster.speeds,
    hover: monster.hover,
    challengeRating: monster.challengeRating,
  };
}
