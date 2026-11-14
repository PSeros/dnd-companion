import { combineRollModes, type RollMode } from '../dice/diceRoll';
import { type D20Test, type D20Threat, scopeApplies, scopeAppliesAgainst } from '../effects/d20Scope';
import type { EffectChange, HalfRounding } from '../effects/effectChange';

/** Vorteil, Nachteil oder Bonus, der nur gegen etwas Bestimmtes gilt; der Bogen nennt ihn, rechnet ihn aber nicht ein. */
export type ConditionalRoll =
  | { readonly mode: 'advantage' | 'disadvantage'; readonly against: D20Threat }
  | { readonly bonus: number; readonly against: D20Threat };

/** Alles, was Effekte an einer W20-Prüfung ändern */
export interface D20Adjustment {
  readonly bonus: number;
  /** Zusätzliche Würfel wie `1W4` (Segnen) oder `-1W4` (Schwächen) */
  readonly dice: readonly string[];
  readonly mode: RollMode;
  readonly autoFail: boolean;
  readonly conditional: readonly ConditionalRoll[];
}

export function d20AdjustmentFor(changes: readonly EffectChange[], test: D20Test): D20Adjustment {
  const applicable = changes.filter((change) => 'scope' in change && scopeApplies(change.scope, test));
  return {
    bonus: applicable.reduce((sum, change) => sum + (change.kind === 'd20Bonus' ? change.amount : 0), 0),
    dice: applicable.flatMap((change) => (change.kind === 'd20Dice' ? [change.dice] : [])),
    mode: combineRollModes(applicable.flatMap((change) => (change.kind === 'rollMode' ? [change.mode] : []))),
    autoFail: applicable.some((change) => change.kind === 'autoFail'),
    conditional: conditionalRolls(changes, test),
  };
}

function conditionalRolls(changes: readonly EffectChange[], test: D20Test): ConditionalRoll[] {
  return changes.flatMap((change) => conditionalRollOf(change, test));
}

function conditionalRollOf(change: EffectChange, test: D20Test): ConditionalRoll[] {
  if (change.kind !== 'rollMode' && change.kind !== 'd20Bonus') {
    return [];
  }
  const { against } = change.scope;
  if (against === undefined || !scopeAppliesAgainst(change.scope, test)) {
    return [];
  }
  return [change.kind === 'rollMode' ? { mode: change.mode, against } : { bonus: change.amount, against }];
}

/** Halbe Übung für die Prüfung; gelten beide Rundungen, gewinnt die aufgerundete. */
export function halfProficiencyFor(changes: readonly EffectChange[], test: D20Test): HalfRounding | null {
  const roundings = changes.flatMap((change) =>
    change.kind === 'halfProficiency' && scopeApplies(change.scope, test) ? [change.rounding] : [],
  );
  if (roundings.length === 0) {
    return null;
  }
  return roundings.includes('up') ? 'up' : 'down';
}

/** Der höchste Mindestwurf, der für die Prüfung gilt; null, wenn keiner gilt. */
export function minimumRollFor(
  changes: readonly EffectChange[],
  check: { readonly test: D20Test; readonly proficient: boolean },
): number | null {
  const values = changes.flatMap((change) =>
    change.kind === 'minimumRoll' &&
    scopeApplies(change.scope, check.test) &&
    (check.proficient || !change.proficientOnly)
      ? [change.value]
      : [],
  );
  return values.length === 0 ? null : Math.max(...values);
}
