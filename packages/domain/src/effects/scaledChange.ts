import type { Ability } from '../abilities/abilityScore';
import type { EffectChange } from './effectChange';

/** [ab Stufe, Wert]: eine Zahl oder Würfel wie `1W8`, aufsteigend nach Stufe */
export type ScaleStep = readonly [number, number | string];

/** Ein Wert, der in Schritten mit der Stufe wächst oder dem Attributsmodifikator folgt */
export type ScaledValue =
  | { readonly kind: 'steps'; readonly steps: readonly ScaleStep[] }
  | { readonly kind: 'abilityModifier'; readonly ability: Ability; readonly minimum: number };

/** Eine Änderung, deren Hauptwert (Bonus, Würfel, Rate …) erst für den Charakter feststeht */
export interface ScaledChange {
  readonly change: EffectChange;
  readonly value: ScaledValue;
}

/** Klassenstufe des Merkmals (ohne Klasse die Charakterstufe) und die Attributsmodifikatoren */
export interface ScaleContext {
  readonly level: number;
  readonly modifiers: Readonly<Record<Ability, number>>;
}

/** null, solange die Stufe den ersten Schritt nicht erreicht */
export function resolveScaledChange(scaled: ScaledChange, context: ScaleContext): EffectChange | null {
  const value = valueAt(scaled.value, context);
  return value === null ? null : withPrimaryValue(scaled.change, value);
}

function valueAt(scale: ScaledValue, context: ScaleContext): number | string | null {
  if (scale.kind === 'abilityModifier') {
    return Math.max(scale.minimum, context.modifiers[scale.ability]);
  }
  return scale.steps.findLast(([fromLevel]) => context.level >= fromLevel)?.[1] ?? null;
}

/** Der Wert, um den es bei der Änderung geht; Würfel nur, wo die Änderung Würfel trägt */
function withPrimaryValue(change: EffectChange, value: number | string): EffectChange {
  if (typeof value === 'string') {
    return change.kind === 'd20Dice' || change.kind === 'weaponDamageDice' ? { ...change, dice: value } : change;
  }
  const field = NUMBER_FIELDS[change.kind];
  return field === undefined ? change : ({ ...change, [field]: value } as EffectChange);
}

/** Welches Feld die Zahl einer Änderung trägt; der Kampfrausch wächst im Schaden, nicht im Angriff */
const NUMBER_FIELDS: Partial<Record<EffectChange['kind'], string>> = {
  d20Bonus: 'amount',
  weaponBonus: 'damage',
  criticalRange: 'minimum',
  stat: 'value',
  movement: 'value',
  sense: 'value',
  minimumRoll: 'value',
};
