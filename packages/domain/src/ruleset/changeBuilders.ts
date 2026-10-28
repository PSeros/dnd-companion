import type { Ability } from '../abilities/abilityScore';
import type { D20Scope } from '../effects/d20Scope';
import type { EffectChange, NumericStat, StatOperation } from '../effects/effectChange';

export const advantageOn = (scope: D20Scope): EffectChange => ({ kind: 'rollMode', scope, mode: 'advantage' });
export const disadvantageOn = (scope: D20Scope): EffectChange => ({ kind: 'rollMode', scope, mode: 'disadvantage' });
export const autoFailSave = (ability: Ability): EffectChange => ({
  kind: 'autoFail',
  scope: { test: 'savingThrow', ability },
});
export const statChange = (stat: NumericStat, operation: StatOperation, value: number): EffectChange => ({
  kind: 'stat',
  stat,
  operation,
  value,
});
