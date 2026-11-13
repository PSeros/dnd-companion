import {
  ABILITIES,
  ARMOR_CONDITIONS,
  ARMOR_TYPES,
  COINS,
  D20_TESTS,
  DAMAGE_DEFENSES,
  DAMAGE_TYPES,
  ITEM_CATEGORIES,
  ITEM_RARITIES,
  NUMERIC_STATS,
  RECHARGE_TRIGGERS,
  type Skill,
  SKILLS,
  STAT_OPERATIONS,
  WEAPON_PROPERTIES,
} from '@dnd/domain';
import { z } from 'zod';

const shortText = z.string().max(200);
const dice = z.string().max(20);
const damagePart = z.strictObject({ dice, type: z.enum(DAMAGE_TYPES) });
const scope = z.strictObject({
  test: z.enum(D20_TESTS).optional(),
  ability: z.enum(ABILITIES).optional(),
  skill: z.enum(SKILLS as readonly [Skill, ...Skill[]]).optional(),
});

const weapon = z.strictObject({
  category: z.enum(['simple', 'martial']),
  kind: z.enum(['melee', 'ranged']),
  ability: z.enum(ABILITIES).nullable(),
  damage: damagePart.nullable(),
  extraDamage: z.array(damagePart).max(10),
  versatileDice: dice.nullable(),
  range: z.strictObject({ normal: z.number(), long: z.number() }).nullable(),
  properties: z.array(z.enum(WEAPON_PROPERTIES)).max(WEAPON_PROPERTIES.length),
  propertiesText: shortText,
  mastery: shortText.nullable(),
});

const armor = z.strictObject({
  type: z.enum(ARMOR_TYPES),
  armorClass: z.int(),
  strength: z.int().nullable(),
  stealthDisadvantage: z.boolean(),
});

const change = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('stat'),
    stat: z.enum(NUMERIC_STATS),
    operation: z.enum(STAT_OPERATIONS),
    value: z.int(),
  }),
  z.strictObject({ kind: z.literal('d20Bonus'), scope, amount: z.int() }),
  z.strictObject({ kind: z.literal('rollMode'), scope, mode: z.enum(['advantage', 'disadvantage']) }),
  z.strictObject({
    kind: z.literal('damageDefense'),
    defense: z.enum(DAMAGE_DEFENSES),
    damageType: z.enum([...DAMAGE_TYPES, 'all']),
  }),
]);

const rolled = z.strictObject({ dice });

const charges = z.strictObject({
  maximum: z.int(),
  recharge: z
    .strictObject({ on: z.enum(RECHARGE_TRIGGERS), amount: z.union([z.literal('all'), z.int(), rolled]) })
    .nullable(),
  start: z.union([z.literal('full'), z.literal('empty'), rolled]),
  gainOnDamage: z.strictObject({ divisor: z.int() }).optional(),
  gainEntered: z.literal(true).optional(),
});

/** Der Editor kennt bisher nur passive Werte; Eigenschaften, Schalter und Sorten kommen mit dem Baukasten. */
const mechanics = z.strictObject({
  passive: z.array(z.strictObject({ change, when: z.enum(ARMOR_CONDITIONS).optional() })).max(20),
  powers: z.tuple([]),
  toggles: z.tuple([]),
  grants: z.strictObject({ savingThrows: z.tuple([]), skills: z.tuple([]), weapons: z.tuple([]) }),
  variants: z.tuple([]),
});

/** Die Form eines selbst angelegten Gegenstands; Grenzen und Würfelschreibweise prüft die Domain. */
export const customItemSchema = z.strictObject({
  name: shortText,
  category: z.enum(ITEM_CATEGORIES),
  rarity: z.enum(ITEM_RARITIES).nullable(),
  weight: z.number().nullable(),
  cost: z.strictObject({ amount: z.int(), coin: z.enum(COINS) }).nullable(),
  attunement: z.boolean(),
  charges: charges.nullable(),
  container: z.boolean(),
  weapon: weapon.nullable(),
  armor: armor.nullable(),
  bonus: z.int().nullable(),
  mechanics,
  description: z.string().max(10_000),
});
