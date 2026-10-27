import { assertValidCharacterLevel } from '../character/characterLevel';

export function proficiencyBonus(characterLevel: number): number {
  assertValidCharacterLevel(characterLevel);
  return 2 + Math.floor((characterLevel - 1) / 4);
}
