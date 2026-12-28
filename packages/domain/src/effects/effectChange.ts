import { ABILITIES, type Ability } from '../abilities/abilityScore';
import type { ArmorClassFormula } from '../armor/armorClassFormula';
import type { DamageDefense, DamageType } from '../combat/damage';
import type { ConditionKey } from '../compendium/condition';
import type { MovementMode } from '../compendium/monster';
import type { CreatureThreat, D20Scope } from './d20Scope';
import type { WeaponCondition } from './weaponCondition';

export const NUMERIC_STATS = [
  'armorClass',
  'speed',
  'hitPointMaximum',
  'spellSaveDc',
  'spellAttackBonus',
  ...ABILITIES,
] as const;
export type NumericStat = (typeof NUMERIC_STATS)[number];

/** In dieser Reihenfolge angewendet: erst addieren, dann vervielfachen, dann Mindestwerte, zuletzt Festwerte. */
export const STAT_OPERATIONS = ['add', 'multiply', 'atLeast', 'set'] as const;
export type StatOperation = (typeof STAT_OPERATIONS)[number];

export type SpecialMovementMode = Exclude<MovementMode, 'walk'>;

export const SENSES = ['darkvision', 'blindsight', 'tremorsense', 'truesight'] as const;
export type Sense = (typeof SENSES)[number];

/** Halber Übungsbonus, abgerundet (Alleskönner) oder aufgerundet (Bemerkenswerter Athlet 2014) */
export type HalfRounding = 'down' | 'up';

/** Zusätzliche TP bei jedem Heilzauber ab dem 1. Grad: `base` + `perSpellLevel` × Grad (Jünger des Lebens) */
export interface HealingBonus {
  readonly base: number;
  readonly perSpellLevel: number;
  /** Nur mit einem Zauberplatz gewirkt (2024), nicht aus einem Gegenstand oder ohne Platz */
  readonly slotOnly?: true;
}

/** Eine mechanische Änderung durch einen Effekt, ein Merkmal oder einen Gegenstand. */
export type EffectChange =
  | { readonly kind: 'd20Bonus'; readonly scope: D20Scope; readonly amount: number }
  /** Würfelbonus wie Segnen (+1W4) oder Schwächen (−1W4) */
  | { readonly kind: 'd20Dice'; readonly scope: D20Scope; readonly dice: string }
  | { readonly kind: 'rollMode'; readonly scope: D20Scope; readonly mode: 'advantage' | 'disadvantage' }
  | { readonly kind: 'autoFail'; readonly scope: D20Scope }
  /** `maximum` nur bei `add`: höchstens bis dahin, ein höherer Wert bleibt (Ionenstein: +2, höchstens 20). */
  | {
      readonly kind: 'stat';
      readonly stat: NumericStat;
      readonly operation: StatOperation;
      readonly value: number;
      readonly maximum?: number;
    }
  | { readonly kind: 'armorClassFormula'; readonly formula: ArmorClassFormula }
  | { readonly kind: 'damageDefense'; readonly defense: DamageDefense; readonly damageType: DamageType | 'all' }
  /** Bonus oder Abzug auf Angriff und Schaden mit passenden Waffen, etwa durch einen Schalter */
  | { readonly kind: 'weaponBonus'; readonly attack: number; readonly damage: number; readonly when: WeaponCondition }
  /** Mindestens diese Rate in Metern; `walking`: so schnell wie zu Fuß (Spinnenklettern) */
  | { readonly kind: 'movement'; readonly mode: SpecialMovementMode; readonly value: number | 'walking' }
  /**
   * Zusätzliche Würfel bei jedem Waffentreffer; ohne Schadensart zählt die der Waffe (Vergrößern), ohne `when` jede
   * Waffe. Nur gegen eine Kreaturenart oder bei einer natürlichen 20 ist es ein Hinweis am Angriff, nicht eingerechnet.
   */
  | {
      readonly kind: 'weaponDamageDice';
      readonly dice: string;
      readonly damageType: DamageType | null;
      readonly when?: WeaponCondition;
      readonly against?: CreatureThreat;
      readonly onNatural20?: true;
    }
  /** Sinne in Metern; gibt es mehrere derselben Art, gilt der weiteste. */
  | { readonly kind: 'sense'; readonly sense: Sense; readonly value: number }
  /** Der Zustand wirkt nicht, auch wenn er gesetzt ist (Reinheit des Körpers). */
  | { readonly kind: 'conditionImmunity'; readonly condition: Exclude<ConditionKey, 'exhaustion'> }
  /** Halber Übungsbonus auf passende Würfe ohne Übung (Alleskönner) */
  | { readonly kind: 'halfProficiency'; readonly scope: D20Scope; readonly rounding: HalfRounding }
  /** Ein W20 unter `value` zählt als `value` (Verlässliches Talent); `proficientOnly`: nur bei geübten Würfen */
  | { readonly kind: 'minimumRoll'; readonly scope: D20Scope; readonly value: number; readonly proficientOnly: boolean }
  /** Waffenangriffe treffen ab diesem W20-Ergebnis kritisch (Verbesserter kritischer Treffer: 19). */
  | { readonly kind: 'criticalRange'; readonly minimum: number }
  /** Heilzauber des Trägers stellen mehr TP wieder her (Jünger des Lebens). */
  | { readonly kind: 'healingBonus'; readonly bonus: HealingBonus }
  /** Heilzauber des Trägers brauchen keinen Wurf: Jeder Würfel zählt voll (Höchste Heilung). */
  | { readonly kind: 'maximumHealing' };

export type StatChange = Extract<EffectChange, { kind: 'stat' }>;

export function applyStatChanges(base: number, changes: readonly StatChange[]): number {
  return STAT_OPERATIONS.reduce(
    (value, operation) =>
      changes
        .filter((change) => change.operation === operation)
        .reduce((current, change) => applyOperation(current, change), value),
    base,
  );
}

function applyOperation(current: number, change: StatChange): number {
  switch (change.operation) {
    case 'add':
      return change.maximum === undefined ? current + change.value : cappedAdd(current, change.value, change.maximum);
    case 'multiply':
      return current * change.value;
    case 'atLeast':
      return Math.max(current, change.value);
    case 'set':
      return change.value;
  }
}

function cappedAdd(current: number, value: number, maximum: number): number {
  return current >= maximum ? current : Math.min(maximum, current + value);
}

export function statChangesFor(changes: readonly EffectChange[], stat: NumericStat): StatChange[] {
  return changes.filter((change): change is StatChange => change.kind === 'stat' && change.stat === stat);
}

export function isAbilityStat(stat: NumericStat): stat is Ability {
  return (ABILITIES as readonly string[]).includes(stat);
}
