import { ABILITIES, type EffectChange } from '@dnd/domain';
import { signed } from '../wizard/wizardLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Worauf eine eigene Anpassung wirken kann */
export const ADJUSTMENT_TARGETS = [
  'armorClass',
  'initiative',
  'speed',
  'hitPointMaximum',
  'attackRolls',
  'savingThrows',
  'spellSaveDc',
  'spellAttackBonus',
  ...ABILITIES,
] as const;
export type AdjustmentTarget = (typeof ADJUSTMENT_TARGETS)[number];

const D20_TARGETS = { initiative: 'initiative', attackRolls: 'attackRoll', savingThrows: 'savingThrow' } as const;

/** „RK +1“ wird zur Änderung am Bogen: Zahlenwerte addieren, Würfe bekommen einen Bonus. */
export function adjustmentChangeOf(target: AdjustmentTarget, value: number): EffectChange {
  if (target === 'initiative' || target === 'attackRolls' || target === 'savingThrows') {
    return { kind: 'd20Bonus', scope: { test: D20_TARGETS[target] }, amount: value };
  }
  return { kind: 'stat', stat: target, operation: 'add', value };
}

/** „Rüstungsklasse +1“, „Initiative −2“ */
export function adjustmentText(change: EffectChange, t: Translate): string {
  if (change.kind === 'stat') {
    return `${t(`characters.adjustments.targets.${change.stat}`)} ${signed(change.value)}`;
  }
  if (change.kind === 'd20Bonus') {
    const target = Object.entries(D20_TARGETS).find(([, test]) => test === change.scope.test)?.[0] ?? 'attackRolls';
    return `${t(`characters.adjustments.targets.${target}`)} ${signed(change.amount)}`;
  }
  return '';
}
