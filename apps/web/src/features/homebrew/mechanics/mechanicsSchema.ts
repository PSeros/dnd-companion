import { ABILITIES, ARMOR_CONDITIONS, EFFECT_SCALINGS, RECHARGE_TRIGGERS, type Skill, SKILLS } from '@dnd/domain';
import { z } from 'zod';
import { effectChangeSchema, effectConditionSchema } from '../../shared/effectChangeSchema';
import type { MechanicsDraft } from './mechanicsDraft';

const MAX_SLOT = 9;
const name = z.string().trim().min(1).max(80);
const changes = z.array(effectChangeSchema).max(20);
const perSlotAbove = z.int().min(0).max(100).optional();

export const targetsSchema = z.strictObject({
  allies: z.int().min(1).max(99),
  perSlotAbove: z.int().min(0).max(10),
  self: z.literal(true).optional(),
});

/** Höchstens 24 Stunden in Runden */
export const durationRounds = z.int().min(1).max(14_400);

const duration = z.strictObject({
  concentration: z.boolean(),
  rounds: durationRounds.nullable(),
  endsOnRest: z.literal('longRest').optional(),
});

const effectAction = z.strictObject({
  kind: z.literal('effect'),
  targets: targetsSchema,
  duration,
  changes,
  condition: effectConditionSchema.optional(),
  variants: z.array(z.strictObject({ name, changes })).max(10).optional(),
  higherSlots: z
    .array(z.strictObject({ minSlot: z.int().min(1).max(MAX_SLOT), changes }))
    .max(MAX_SLOT)
    .optional(),
});

const temporaryHitPoints = z.strictObject({
  perLevel: z.int().min(0).max(10),
  ability: z.enum(ABILITIES).nullable(),
  base: z.int().min(0).max(500).optional(),
  perSlotAbove,
});

const dice = z.string().regex(/^\d{1,2}W\d{1,3}$/);

/** Kommt mit einer Kopie aus dem SRD: was der Dialog zu würfeln vorschlägt */
const roll = z.strictObject({
  dice: dice.optional(),
  diceByLevel: z
    .array(z.tuple([z.int().min(1).max(20), dice]))
    .max(20)
    .optional(),
  bonus: z.int().min(0).max(500).optional(),
  perLevel: z.int().min(0).max(10).optional(),
  dicePerSlotAbove: z.int().min(0).max(20).optional(),
  bonusPerSlotAbove: z.int().min(0).max(100).optional(),
  ability: z.enum([...ABILITIES, 'spellcasting']).optional(),
  half: z.literal(true).optional(),
});

/** Was beim Wirken, Auslösen oder Benutzen passiert; Gegenstände nutzen es auch. */
export const actionSchema = z.discriminatedUnion('kind', [
  effectAction,
  z.strictObject({
    kind: z.literal('heal'),
    targets: targetsSchema,
    amount: z.union([z.literal('entered'), z.int().min(1).max(1000)]),
    perSlotAbove,
    roll: roll.optional(),
  }),
  z.strictObject({
    kind: z.literal('temporaryHitPoints'),
    targets: targetsSchema,
    amount: z.union([z.literal('entered'), temporaryHitPoints]),
    roll: roll.optional(),
  }),
  z.strictObject({
    kind: z.literal('removeConditions'),
    targets: targetsSchema,
    conditions: z.array(effectConditionSchema).min(1).max(15),
    pick: z.enum(['one', 'all']),
  }),
  z.strictObject({
    kind: z.literal('summon'),
    creatures: z.array(name).min(1).max(20),
    count: z.int().min(1).max(50),
    exclusive: z.boolean(),
    perSlotAbove,
  }),
]);

const uses = z.strictObject({
  count: z.discriminatedUnion('kind', [
    z.strictObject({ kind: z.literal('fixed'), count: z.int().min(1).max(20) }),
    z.strictObject({ kind: z.literal('proficiencyBonus') }),
    z.strictObject({
      kind: z.literal('abilityModifier'),
      ability: z.enum(ABILITIES),
      bonus: z.int().min(-5).max(10),
      minimum: z.int().min(0).max(5),
    }),
  ]),
  recharge: z.enum(RECHARGE_TRIGGERS),
});

const grantedSpell = z.strictObject({
  name,
  uses: z.union([z.int().min(1).max(20), z.literal('proficiencyBonus'), z.literal('atWill')]),
  recharge: z.enum(RECHARGE_TRIGGERS),
  minLevel: z.int().min(1).max(20).optional(),
});

const grants = z.strictObject({
  spells: z.array(grantedSpell).max(20),
  savingThrows: z.array(z.enum(ABILITIES)).max(ABILITIES.length),
  skills: z.array(z.enum(SKILLS as readonly [Skill, ...Skill[]])).max(SKILLS.length),
});

export const mechanicsDraftSchema = z.strictObject({
  actions: z.array(actionSchema).max(8),
  passives: z
    .array(
      z.strictObject({
        when: z.enum(ARMOR_CONDITIONS).nullable(),
        per: z.enum(EFFECT_SCALINGS).nullable(),
        changes,
      }),
    )
    .max(10),
  uses: uses.nullable(),
  toggles: z.array(z.strictObject({ changes, rounds: durationRounds.optional() })).max(6),
  grants,
  cost: z
    .strictObject({ pool: z.string().min(1).max(80), amount: z.union([z.int().min(1).max(20), z.literal('entered')]) })
    .nullable(),
});

/** Der Baukasten schickt seinen Entwurf als JSON; null bei unlesbarem oder unpassendem Inhalt. */
export function parseMechanicsDraft(json: unknown): MechanicsDraft | null {
  if (typeof json !== 'string') {
    return null;
  }
  try {
    const parsed = mechanicsDraftSchema.safeParse(JSON.parse(json));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
