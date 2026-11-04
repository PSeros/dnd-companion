import type { RandomSource } from '../ports/randomSource';

export const DIE_SIDES = [4, 6, 8, 10, 12, 20, 100] as const;
export type DieSides = (typeof DIE_SIDES)[number];

/** Würfeln in der App ist nur eine Hilfe zum Eintippen; die Würfel fallen auf dem Server. */
export class DiceRoller {
  constructor(private readonly deps: { readonly random: RandomSource }) {}

  /** Die Summe von `count` gleichen Würfeln, etwa 3W8 */
  execute(input: { readonly sides: DieSides; readonly count: number }): number {
    return Array.from({ length: input.count }, () => this.deps.random.integerBetween(1, input.sides)).reduce(
      (sum, rolled) => sum + rolled,
      0,
    );
  }
}
