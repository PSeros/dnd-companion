import type { CharacterClass, Feature } from '@dnd/domain';
import { MissingValueError } from '../structured/required';

/** Die Unterklasse kommt mit ihrem frühesten Merkmal hinzu (2014: Kleriker 1, Druide 2 …). */
export function subclassLevelOf(
  features: readonly Pick<Feature, 'kind' | 'characterClass' | 'level'>[],
  characterClass: CharacterClass,
): number {
  const levels = features.flatMap((feature) =>
    feature.kind === 'subclassFeature' && feature.characterClass === characterClass && feature.level !== null
      ? [feature.level]
      : [],
  );
  if (levels.length === 0) {
    throw new MissingValueError(`Unterklassenmerkmale für ${characterClass}`);
  }
  return Math.min(...levels);
}
