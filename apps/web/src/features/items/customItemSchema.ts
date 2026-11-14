import {
  ABILITIES,
  ARMOR_CONDITIONS,
  ARMOR_TYPES,
  COINS,
  DAMAGE_TYPES,
  ITEM_CATEGORIES,
  ITEM_RARITIES,
  RECHARGE_TRIGGERS,
  type Skill,
  SKILLS,
  WEAPON_PROPERTIES,
} from '@dnd/domain';
import { z } from 'zod';
import { actionSchema, targetsSchema } from '../homebrew/mechanics/mechanicsSchema';
import { d20ScopeSchema, effectChangeSchema } from '../shared/effectChangeSchema';

const shortText = z.string().max(200);
const dice = z.string().max(20);
const damagePart = z.strictObject({ dice, type: z.enum(DAMAGE_TYPES) });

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

/** Was der Editor anbietet, dazu, was Vorlagen aus der Schatzkammer mitbringen (Robe des Erzmagiers: RK 15 + GES) */
const change = z.union([
  effectChangeSchema,
  z.strictObject({
    kind: z.literal('armorClassFormula'),
    formula: z.strictObject({
      name: shortText,
      base: z.int(),
      abilities: z.array(z.enum(ABILITIES)).max(ABILITIES.length),
      abilityBonusCap: z.int().optional(),
    }),
  }),
  z.strictObject({ kind: z.literal('autoFail'), scope: d20ScopeSchema }),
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

const passive = z.strictObject({ change, when: z.enum(ARMOR_CONDITIONS).optional() });

/** Wie bei Zaubern und Merkmalen, dazu Heilung und temporäre TP in Höhe der verbrauchten Ladungen */
const itemAction = z.union([
  actionSchema,
  z.strictObject({ kind: z.literal('heal'), targets: targetsSchema, amount: z.literal('spentCharges') }),
  z.strictObject({ kind: z.literal('temporaryHitPoints'), targets: targetsSchema, amount: z.literal('spentCharges') }),
]);

const powerEffect = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('spell'),
    spell: shortText,
    level: z.int().optional(),
    saveDc: z.int().optional(),
    attackBonus: z.int().optional(),
  }),
  z.strictObject({ kind: z.literal('actions'), actions: z.array(itemAction).max(20) }),
  z.strictObject({ kind: z.literal('adjustment'), change }),
]);

const powerCost = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('free') }),
  z.strictObject({
    kind: z.literal('charges'),
    amount: z.int(),
    perLevelAbove: z.int().optional(),
    maxLevel: z.int().optional(),
  }),
  z.strictObject({ kind: z.literal('chosenCharges'), min: z.int(), max: z.int() }),
  z.strictObject({ kind: z.literal('allCharges') }),
  z.strictObject({ kind: z.literal('consume') }),
]);

const power = z.strictObject({
  name: shortText,
  effect: powerEffect,
  cost: powerCost,
  uses: z.strictObject({ count: z.int(), recharge: z.enum(RECHARGE_TRIGGERS) }).optional(),
});

const mechanics = z.strictObject({
  passive: z.array(passive).max(20),
  powers: z.array(power).max(20),
  toggles: z.array(z.strictObject({ changes: z.array(change).max(20) })).max(20),
  grants: z.strictObject({
    savingThrows: z.array(z.enum(ABILITIES)).max(ABILITIES.length),
    skills: z.array(z.enum(SKILLS as readonly [Skill, ...Skill[]])).max(SKILLS.length),
    weapons: z.array(shortText).max(20),
  }),
  variants: z
    .array(z.strictObject({ name: shortText, passive: z.array(passive).max(20), powers: z.array(power).max(20) }))
    .max(20),
  spellScroll: z.literal(true).optional(),
  unhinderedArmor: z.literal(true).optional(),
});

/** Die Form eines selbst angelegten Gegenstands; Grenzen, Würfelschreibweise und Zusammenhänge prüft die Domain. */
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
  description: z.string().max(20_000),
});
