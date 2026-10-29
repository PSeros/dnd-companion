import { ABILITIES, type AbilityScoreRoll, rollAbilityScore } from '@dnd/domain';
import type { RandomSource } from '../ports/randomSource';

/** Sechs Würfe nach der Würfelmethode (4W6, der niedrigste fällt weg), die der Spieler danach verteilt */
export class RollAbilityScores {
  constructor(private readonly deps: { readonly random: RandomSource }) {}

  execute(): readonly AbilityScoreRoll[] {
    const rollDie = (sides: number) => this.deps.random.integerBetween(1, sides);
    return ABILITIES.map(() => rollAbilityScore(rollDie));
  }
}
