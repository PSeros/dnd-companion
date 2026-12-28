import type { StateChange } from '@dnd/application';
import {
  asInventoryEntryId,
  EFFECT_CONDITIONS,
  EXHAUSTION_DEATH_LEVEL,
  HIT_DICE,
  MAX_CALLED_AT_ONCE,
  MAX_SPELL_LEVEL,
} from '@dnd/domain';
import { z } from 'zod';

const MAX_ID_LENGTH = 160;
const MAX_AMOUNT = 1000;
const D20 = 20;
const MAX_HIT_DICE = 40;
const MAX_ROLL = 12;
const MAX_TARGETS = 20;
const MAX_VARIANT_LENGTH = 80;
/** 9. Grad × W12 */
const MAX_SLOT_HEALING = 108;
const MAX_POWER_LENGTH = 120;
const MAX_CHARGES = 1000;
const MAX_ITEMS = 200;

const poolId = z.string().min(1).max(MAX_ID_LENGTH);
const amount = z.int().min(1).max(MAX_AMOUNT);
const entryId = z.uuid().transform(asInventoryEntryId);
/** Eingetippte Würfe für Gegenstände, die gewürfelt aufladen */
const recharges = z
  .array(z.strictObject({ entryId, rolled: z.int().min(0).max(MAX_CHARGES) }))
  .max(MAX_ITEMS)
  .optional();

/** Was beim Wirken und Auslösen gewählt wurde */
const reach = {
  targetIds: z.array(z.string().min(1).max(MAX_ID_LENGTH)).max(MAX_TARGETS).optional(),
  healing: amount.optional(),
  healingShares: z
    .array(z.strictObject({ targetId: z.string().min(1).max(MAX_ID_LENGTH), amount }))
    .max(MAX_TARGETS)
    .optional(),
  temporaryHitPoints: amount.optional(),
  summon: z
    .strictObject({ creatureId: z.string().min(1).max(MAX_ID_LENGTH), count: z.int().min(1).max(MAX_CALLED_AT_ONCE) })
    .optional(),
  variant: z.string().min(1).max(MAX_VARIANT_LENGTH).optional(),
  condition: z.enum(EFFECT_CONDITIONS).optional(),
};

/** Was der Client schicken darf; ob Pool, Zauber und Trefferwürfel zum Charakter passen, prüft der Use Case. */
const changeSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('spendResource'), poolId, amount }),
  z.strictObject({ kind: z.literal('regainResource'), poolId, amount }),
  z.strictObject({
    kind: z.literal('castSpell'),
    spellId: z.string().min(1).max(MAX_ID_LENGTH),
    poolId: poolId.nullable(),
    ...reach,
  }),
  z.strictObject({ kind: z.literal('useFeature'), featureId: z.string().min(1).max(MAX_ID_LENGTH), ...reach }),
  z.strictObject({
    kind: z.literal('toggleFeature'),
    featureId: z.string().min(1).max(MAX_ID_LENGTH),
    toggleIndex: z.int().min(0).max(MAX_TARGETS),
  }),
  z.strictObject({
    kind: z.literal('useItem'),
    entryId,
    power: z.string().min(1).max(MAX_POWER_LENGTH),
    level: z.int().min(0).max(MAX_SPELL_LEVEL).optional(),
    charges: z.int().min(1).max(MAX_CHARGES).optional(),
    ...reach,
  }),
  z.strictObject({ kind: z.literal('toggleItem'), entryId, toggleIndex: z.int().min(0).max(MAX_TARGETS) }),
  z.strictObject({ kind: z.literal('endConcentration') }),
  z.strictObject({ kind: z.literal('endEffect'), effectId: z.string().min(1).max(MAX_ID_LENGTH) }),
  z.strictObject({ kind: z.literal('addCondition'), condition: z.enum(EFFECT_CONDITIONS) }),
  z.strictObject({
    kind: z.literal('exhaustion'),
    delta: z
      .int()
      .min(-EXHAUSTION_DEATH_LEVEL)
      .max(EXHAUSTION_DEATH_LEVEL)
      .refine((delta) => delta !== 0),
  }),
  z.strictObject({ kind: z.literal('inspiration'), active: z.boolean() }),
  z.strictObject({ kind: z.literal('damage'), amount }),
  z.strictObject({ kind: z.literal('heal'), amount }),
  z.strictObject({ kind: z.literal('temporaryHitPoints'), amount }),
  z.strictObject({ kind: z.literal('deathSave'), natural: z.int().min(1).max(D20) }),
  z.strictObject({
    kind: z.literal('adjustDeathSaves'),
    mark: z.enum(['success', 'failure']),
    delta: z.union([z.literal(1), z.literal(-1)]),
  }),
  z.strictObject({
    kind: z.literal('shortRest'),
    hitDice: z
      .array(
        z.strictObject({ die: z.union(HIT_DICE.map((die) => z.literal(die))), rolled: z.int().min(1).max(MAX_ROLL) }),
      )
      .max(MAX_HIT_DICE),
    recharges,
  }),
  z.strictObject({ kind: z.literal('longRest'), recharges }),
  z.strictObject({ kind: z.literal('slotHealing'), poolId, rolled: z.int().min(1).max(MAX_SLOT_HEALING) }),
]);

export function parseStateChange(input: unknown): StateChange | null {
  const parsed = changeSchema.safeParse(input);
  return parsed.success ? parsed.data : null;
}
