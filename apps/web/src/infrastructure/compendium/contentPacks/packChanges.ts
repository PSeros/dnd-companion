import {
  type CreatureThreat,
  type D20Scope,
  type DamageType,
  type EffectChange,
  type EffectCondition,
  type ScaledChange,
  type ScaledValue,
  type SpecialMovementMode,
  type WeaponCondition,
  WEAPON_CONDITIONS,
} from '@dnd/domain';
import type { z } from 'zod';
import type { diceScaleSchema, numberScaleSchema, PackChanges, PackEffect, scopeSchema } from './mechanicsSchema';

type NumberScale = z.infer<typeof numberScaleSchema>;
type DiceScale = z.infer<typeof diceScaleSchema>;
type PackScope = z.infer<typeof scopeSchema>;

/** Was eine Wirkung im Paket ändert: feste Änderungen und solche, deren Hauptwert erst für den Charakter feststeht */
export interface ConvertedChanges {
  readonly changes: readonly EffectChange[];
  readonly scaled: readonly ScaledChange[];
}

/** Eine Änderung mit festem Hauptwert (`value: null`) oder mit einem nach Stufe oder Attribut */
interface Valued {
  readonly change: EffectChange;
  readonly value: ScaledValue | null;
}

const MOVEMENT_KEYS = ['fly', 'climb', 'swim', 'burrow'] as const;
const SENSE_KEYS = ['darkvision', 'blindsight', 'tremorsense', 'truesight'] as const;

export function changesOf(apply: PackChanges): ConvertedChanges {
  const valued: Valued[] = [
    ...optional(apply.attackRolls, (value) => d20Valued(value, 'attackRoll')),
    ...optional(apply.savingThrows, (value) => d20Valued(value, 'savingThrow')),
    ...optional(apply.armorClass, (value) => statValued('armorClass', value)),
    ...optional(apply.speed, (value) => statValued('speed', value)),
    ...optional(apply.hitPointMaximum, (value) => statValued('hitPointMaximum', value)),
    ...listOf(apply.resistance).map((damageType) => fixed(resistance(damageType))),
    ...listOf(apply.conditionImmunity).map((condition) => fixed(conditionImmunity(condition))),
    ...listOf(apply.advantage).map((scope) => fixed(rollMode(scope, 'advantage'))),
    ...listOf(apply.disadvantage).map((scope) => fixed(rollMode(scope, 'disadvantage'))),
    ...MOVEMENT_KEYS.flatMap((mode) => optional(apply[mode], (value) => fixed(movement(mode, value)))),
    ...optional(apply.weaponDice, weaponDiceValued),
    ...optional(apply.weapon, ({ attack, damage, when }) =>
      numberValued(damage, (amount) => ({ kind: 'weaponBonus', attack, damage: amount, when })),
    ),
  ];
  return {
    changes: valued.flatMap(({ change, value }) => (value === null ? [change] : [])),
    scaled: valued.flatMap(({ change, value }) => (value === null ? [] : [{ change, value }])),
  };
}

/** Eine passive Wirkung; das Schema lässt genau einen Wert zu, die Reihenfolge hier ist darum gleichgültig. */
export function sheetChangeOf(effect: PackEffect, name: string): Valued {
  return (
    formulaOrDefense(effect, name) ??
    healingOf(effect) ??
    traitOf(effect) ??
    d20EffectOf(effect) ??
    statEffectOf(effect)
  );
}

function statEffectOf(effect: PackEffect): Valued {
  if (effect.abilityScore !== undefined) {
    return fixed(abilityScoreOf(effect.abilityScore));
  }
  if (effect.armorClass !== undefined) {
    return statValued('armorClass', effect.armorClass);
  }
  return effect.speed === undefined
    ? statValued('hitPointMaximum', effect.hitPointMaximum ?? 0)
    : statValued('speed', effect.speed);
}

function abilityScoreOf(score: NonNullable<PackEffect['abilityScore']>): EffectChange {
  const { ability, operation, value, maximum } = score;
  return { kind: 'stat', stat: ability, operation, value, ...(maximum === undefined ? {} : { maximum }) };
}

function formulaOrDefense(effect: PackEffect, name: string): Valued | null {
  if (effect.armorClassFormula !== undefined) {
    return fixed({ kind: 'armorClassFormula', formula: { name, ...effect.armorClassFormula } });
  }
  if (effect.resistance !== undefined) {
    return fixed(resistance(effect.resistance));
  }
  if (effect.immunity !== undefined) {
    return fixed({ kind: 'damageDefense', defense: 'immunity', damageType: effect.immunity });
  }
  return effect.conditionImmunity === undefined ? null : fixed(conditionImmunity(effect.conditionImmunity));
}

/** Was zu den eigenen Heilzaubern dazukommt */
function healingOf(effect: PackEffect): Valued | null {
  if (effect.healingBonus !== undefined) {
    const { base, perSpellLevel, slotOnly } = effect.healingBonus;
    const bonus = { base, perSpellLevel, ...(slotOnly === undefined ? {} : { slotOnly }) };
    return fixed({ kind: 'healingBonus', bonus });
  }
  return effect.maximumHealing === undefined ? null : fixed({ kind: 'maximumHealing' });
}

/** Sinne, Bewegungsarten, Krit-Bereich und Zusatzwürfel */
function traitOf(effect: PackEffect): Valued | null {
  const sense = SENSE_KEYS.find((key) => effect[key] !== undefined);
  if (sense !== undefined) {
    return fixed({ kind: 'sense', sense, value: effect[sense] ?? 0 });
  }
  const mode = MOVEMENT_KEYS.find((key) => effect[key] !== undefined);
  if (mode !== undefined) {
    return fixed(movement(mode, effect[mode] ?? 'walking'));
  }
  if (effect.criticalRange !== undefined) {
    return fixed({ kind: 'criticalRange', minimum: effect.criticalRange });
  }
  return effect.weaponDice === undefined
    ? null
    : weaponDiceValued({ ...effect.weaponDice, when: weaponConditionOf(effect.when) });
}

function d20EffectOf(effect: PackEffect): Valued | null {
  if (effect.advantage !== undefined || effect.disadvantage !== undefined) {
    return fixed(
      effect.advantage === undefined
        ? rollMode(effect.disadvantage ?? {}, 'disadvantage')
        : rollMode(effect.advantage, 'advantage'),
    );
  }
  if (effect.halfProficiency !== undefined) {
    const { rounding, ...scope } = effect.halfProficiency;
    return fixed({ kind: 'halfProficiency', scope: scopeOf(scope), rounding });
  }
  if (effect.minimumRoll !== undefined) {
    const { value, proficientOnly, ...scope } = effect.minimumRoll;
    return fixed({ kind: 'minimumRoll', scope: scopeOf(scope), value, proficientOnly });
  }
  const tests = [
    ['initiative', effect.initiative],
    ['savingThrow', effect.savingThrows],
    ['attackRoll', effect.attackRolls],
  ] as const;
  const [test, amount] = tests.find(([, value]) => value !== undefined) ?? [];
  return test === undefined || amount === undefined
    ? null
    : numberValued(amount, (value) => ({ kind: 'd20Bonus', scope: { test }, amount: value }));
}

export function weaponConditionOf(when: string | undefined): WeaponCondition | undefined {
  return WEAPON_CONDITIONS.find((condition) => condition === when);
}

function weaponDiceValued(weaponDice: {
  readonly dice: string | DiceScale;
  readonly type?: DamageType;
  readonly when?: WeaponCondition;
  readonly against?: CreatureThreat;
  readonly onNatural20?: true;
}): Valued {
  const { dice, type, when, against, onNatural20 } = weaponDice;
  const change: EffectChange = {
    kind: 'weaponDamageDice',
    dice: typeof dice === 'string' ? dice : firstStep(dice),
    damageType: type ?? null,
    ...(when === undefined ? {} : { when }),
    ...(against === undefined ? {} : { against }),
    ...(onNatural20 === undefined ? {} : { onNatural20 }),
  };
  return { change, value: typeof dice === 'string' ? null : scaledValueOf(dice) };
}

/** Eine Zahl oder Würfel; Skalen mit Würfeln werden zu Würfelboni, mit Zahlen zu festen Boni */
function d20Valued(value: number | string | NumberScale | DiceScale, test: 'attackRoll' | 'savingThrow'): Valued {
  if (typeof value === 'number') {
    return fixed({ kind: 'd20Bonus', scope: { test }, amount: value });
  }
  if (typeof value === 'string') {
    return fixed({ kind: 'd20Dice', scope: { test }, dice: value });
  }
  return isDiceScale(value)
    ? { change: { kind: 'd20Dice', scope: { test }, dice: firstStep(value) }, value: scaledValueOf(value) }
    : numberValued(value, (amount) => ({ kind: 'd20Bonus', scope: { test }, amount }));
}

function statValued(stat: 'armorClass' | 'speed' | 'hitPointMaximum', value: number | NumberScale): Valued {
  return numberValued(value, (amount) => ({ kind: 'stat', stat, operation: 'add', value: amount }));
}

function numberValued(value: number | NumberScale, build: (amount: number) => EffectChange): Valued {
  return typeof value === 'number' ? fixed(build(value)) : { change: build(0), value: scaledValueOf(value) };
}

function scaledValueOf(scale: NumberScale | DiceScale): ScaledValue {
  if ('steps' in scale) {
    const steps = Object.entries(scale.steps)
      .map(([level, value]) => [Number(level), value] as const)
      .sort(([a], [b]) => a - b);
    return { kind: 'steps', steps };
  }
  return { kind: 'abilityModifier', ability: scale.ability, minimum: scale.minimum };
}

function isDiceScale(scale: NumberScale | DiceScale): scale is DiceScale {
  return 'steps' in scale && Object.values(scale.steps).some((value) => typeof value === 'string');
}

function firstStep(scale: DiceScale): string {
  return Object.values(scale.steps)[0] ?? '1W4';
}

export function scopeOf(scope: PackScope): D20Scope {
  return Object.fromEntries(Object.entries(scope).filter(([, value]) => value !== undefined)) as D20Scope;
}

function rollMode(scope: PackScope, mode: 'advantage' | 'disadvantage'): EffectChange {
  return { kind: 'rollMode', scope: scopeOf(scope), mode };
}

function resistance(damageType: DamageType | 'all'): EffectChange {
  return { kind: 'damageDefense', defense: 'resistance', damageType };
}

function conditionImmunity(condition: EffectCondition): EffectChange {
  return { kind: 'conditionImmunity', condition };
}

function movement(mode: SpecialMovementMode, value: number | 'walking'): EffectChange {
  return { kind: 'movement', mode, value };
}

function fixed(change: EffectChange): Valued {
  return { change, value: null };
}

function optional<T>(value: T | undefined, convert: (present: T) => Valued): Valued[] {
  return value === undefined ? [] : [convert(value)];
}

function listOf<T>(value: T | readonly T[] | undefined): readonly T[] {
  if (value === undefined) {
    return [];
  }
  return Array.isArray(value) ? value : [value as T];
}
