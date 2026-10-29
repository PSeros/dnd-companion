import type { CharacterSummary } from '@dnd/application';

/** „Hochelf · Magier 1“, bei Klassenkombination „Magier 3 / Kleriker 1“ */
export function characterLine(character: Pick<CharacterSummary, 'species' | 'classes'>): string {
  const classes = character.classes.map((levels) => `${levels.name} ${levels.level}`).join(' / ');
  return [character.species, classes].filter((part) => part !== null && part !== '').join(' · ');
}
