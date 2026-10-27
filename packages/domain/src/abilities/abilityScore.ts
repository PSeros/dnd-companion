export const ABILITIES = ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'] as const;

export type Ability = (typeof ABILITIES)[number];

export type AbilityScores = Readonly<Record<Ability, number>>;

const MIN_ABILITY_SCORE = 1;
const MAX_ABILITY_SCORE = 30;

export class InvalidAbilityScoreError extends Error {
  constructor(score: number) {
    super(`Attributswert muss eine ganze Zahl zwischen ${MIN_ABILITY_SCORE} und ${MAX_ABILITY_SCORE} sein: ${score}`);
    this.name = 'InvalidAbilityScoreError';
  }
}

export function abilityModifier(score: number): number {
  assertValidAbilityScore(score);
  return Math.floor((score - 10) / 2);
}

function assertValidAbilityScore(score: number): void {
  if (!Number.isInteger(score) || score < MIN_ABILITY_SCORE || score > MAX_ABILITY_SCORE) {
    throw new InvalidAbilityScoreError(score);
  }
}
