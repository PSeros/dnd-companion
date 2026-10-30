import type { HitDie } from '@dnd/domain';
import type { RandomSource } from '../ports/randomSource';

/** Der Trefferwürfel eines Stufenaufstiegs, gewürfelt auf dem Server */
export class RollHitPoints {
  constructor(private readonly deps: { readonly random: RandomSource }) {}

  execute(input: { readonly die: HitDie }): number {
    return this.deps.random.integerBetween(1, input.die);
  }
}
