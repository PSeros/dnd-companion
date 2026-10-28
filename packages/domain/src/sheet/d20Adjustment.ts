import { combineRollModes, type RollMode } from '../dice/diceRoll';
import { type D20Test, scopeApplies } from '../effects/d20Scope';
import type { EffectChange } from '../effects/effectChange';

/** Alles, was Effekte an einer W20-Prüfung ändern */
export interface D20Adjustment {
  readonly bonus: number;
  /** Zusätzliche Würfel wie `1W4` (Segnen) oder `-1W4` (Schwächen) */
  readonly dice: readonly string[];
  readonly mode: RollMode;
  readonly autoFail: boolean;
}

export function d20AdjustmentFor(changes: readonly EffectChange[], test: D20Test): D20Adjustment {
  const applicable = changes.filter((change) => 'scope' in change && scopeApplies(change.scope, test));
  return {
    bonus: applicable.reduce((sum, change) => sum + (change.kind === 'd20Bonus' ? change.amount : 0), 0),
    dice: applicable.flatMap((change) => (change.kind === 'd20Dice' ? [change.dice] : [])),
    mode: combineRollModes(applicable.flatMap((change) => (change.kind === 'rollMode' ? [change.mode] : []))),
    autoFail: applicable.some((change) => change.kind === 'autoFail'),
  };
}
