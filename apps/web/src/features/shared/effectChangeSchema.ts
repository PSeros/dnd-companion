import {
  ABILITIES,
  CREATURE_THREATS,
  D20_TESTS,
  D20_THREATS,
  type D20Threat,
  DAMAGE_DEFENSES,
  DAMAGE_TYPES,
  EFFECT_CONDITIONS,
  type EffectCondition,
  NUMERIC_STATS,
  SENSES,
  type Skill,
  SKILLS,
  STAT_OPERATIONS,
  WEAPON_CONDITIONS,
} from '@dnd/domain';
import { z } from 'zod';

/** Würfelschreibweise prüft die Domain; hier nur die Länge. */
const dice = z.string().max(20);
const meters = z.number().min(0).max(1000);

const d20Face = z.int().min(2).max(20);

export const d20ScopeSchema = z.strictObject({
  test: z.enum(D20_TESTS).optional(),
  ability: z.enum(ABILITIES).optional(),
  skill: z.enum(SKILLS as readonly [Skill, ...Skill[]]).optional(),
  against: z.enum(D20_THREATS as readonly [D20Threat, ...D20Threat[]]).optional(),
});

export const effectConditionSchema = z.enum(EFFECT_CONDITIONS as readonly [EffectCondition, ...EffectCondition[]]);

/** Die Änderungen am Bogen, die Gegenstands-Editor und Homebrew-Baukasten anbieten */
export const effectChangeSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('stat'),
    stat: z.enum(NUMERIC_STATS),
    operation: z.enum(STAT_OPERATIONS),
    value: z.int().min(-100).max(1000),
    maximum: z.int().min(1).max(30).optional(),
  }),
  z.strictObject({ kind: z.literal('d20Bonus'), scope: d20ScopeSchema, amount: z.int().min(-30).max(30) }),
  z.strictObject({ kind: z.literal('d20Dice'), scope: d20ScopeSchema, dice }),
  z.strictObject({ kind: z.literal('rollMode'), scope: d20ScopeSchema, mode: z.enum(['advantage', 'disadvantage']) }),
  z.strictObject({
    kind: z.literal('damageDefense'),
    defense: z.enum(DAMAGE_DEFENSES),
    damageType: z.enum([...DAMAGE_TYPES, 'all']),
  }),
  z.strictObject({
    kind: z.literal('movement'),
    mode: z.enum(['burrow', 'climb', 'fly', 'swim']),
    value: z.union([meters, z.literal('walking')]),
  }),
  z.strictObject({ kind: z.literal('sense'), sense: z.enum(SENSES), value: meters }),
  z.strictObject({ kind: z.literal('conditionImmunity'), condition: effectConditionSchema }),
  z.strictObject({
    kind: z.literal('weaponDamageDice'),
    dice,
    damageType: z.enum(DAMAGE_TYPES).nullable(),
    when: z.enum(WEAPON_CONDITIONS).optional(),
    against: z.enum(CREATURE_THREATS).optional(),
    onNatural20: z.literal(true).optional(),
  }),
  z.strictObject({
    kind: z.literal('weaponBonus'),
    attack: z.int().min(-10).max(10),
    damage: z.int().min(-10).max(20),
    when: z.enum(WEAPON_CONDITIONS),
  }),
  z.strictObject({ kind: z.literal('autoFail'), scope: d20ScopeSchema }),
  z.strictObject({ kind: z.literal('halfProficiency'), scope: d20ScopeSchema, rounding: z.enum(['down', 'up']) }),
  z.strictObject({
    kind: z.literal('minimumRoll'),
    scope: d20ScopeSchema,
    value: d20Face,
    proficientOnly: z.boolean(),
  }),
  z.strictObject({ kind: z.literal('criticalRange'), minimum: d20Face }),
]);
