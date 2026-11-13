import { ABILITIES, MAX_SPELL_LEVEL, RECHARGE_TRIGGERS, SKILLS } from '@dnd/domain';
import { z } from 'zod';
import { actionSchema, effectSchema, hasScale, toggleSchema } from './mechanicsSchema';

const MAX_NAME_LENGTH = 80;
const MAX_SHORT_TEXT_LENGTH = 200;
const MAX_COUNT = 20;
const MAX_CHARGES = 100;
const MAX_DIVISOR = 10;
const MAX_DC = 30;
const MAX_ATTACK_BONUS = 20;

const name = z.string().trim().min(1).max(MAX_NAME_LENGTH);
const shortText = z.string().trim().min(1).max(MAX_SHORT_TEXT_LENGTH);
/** Ein Wurf, den die Runde eintippt: „1W6+4“ */
const rolled = z.string().regex(/^\d+W\d+(?:[+-]\d+)?$/, { message: 'Würfel wie „1W6+4“ angeben' });
const charges = z.int().min(1).max(MAX_CHARGES);

/**
 * `charges: 7` oder ausführlich: `{ maximum: 7, recharge: { amount: 1W6+1 }, start: empty }`. Aufladen läuft ohne
 * `on` im Morgengrauen (mit der langen Rast); `gainOnDamage: 2` bietet nach Schaden an, die Hälfte zu sammeln.
 */
export const chargesSchema = z.union([
  charges,
  z.strictObject({
    maximum: charges,
    recharge: z
      .strictObject({
        on: z.enum(RECHARGE_TRIGGERS).default('dawn'),
        amount: z.union([z.literal('all'), charges, rolled]),
      })
      .optional(),
    start: z.union([z.enum(['full', 'empty']), rolled]).default('full'),
    gainOnDamage: z.int().min(1).max(MAX_DIVISOR).optional(),
    gainEntered: z.literal(true).optional(),
  }),
]);

/**
 * Was Benutzen kostet: `free` (Standard), `consume` (ein Stück), `all` (alle Ladungen), eine Zahl (Ladungen),
 * `{ charges: 1, perLevelAbove: 1, maxLevel: 4 }` (Zauber auf höherem Grad) oder `{ min: 1, max: 3 }` (wählbar)
 */
const costSchema = z.union([
  z.enum(['free', 'consume', 'all']),
  charges,
  z.strictObject({
    charges: z.int().min(0).max(MAX_CHARGES),
    perLevelAbove: z.int().min(1).max(MAX_CHARGES).optional(),
    maxLevel: z.int().min(1).max(MAX_SPELL_LEVEL).optional(),
  }),
  z
    .strictObject({ min: charges, max: charges })
    .refine((range) => range.min <= range.max, { message: 'min darf nicht über max liegen' }),
]);

/** Wie bei Zaubern, dazu Heilung oder temporäre TP in Höhe der eben verbrauchten Ladungen (`spentCharges`) */
const spentChargesTargets = z
  .strictObject({ allies: z.int().min(1).max(MAX_COUNT).default(1), self: z.literal(true).optional() })
  .default({ allies: 1 });
const itemActionSchema = z.union([
  actionSchema,
  z.strictObject({ targets: spentChargesTargets, heal: z.literal('spentCharges') }),
  z.strictObject({ targets: spentChargesTargets, temporaryHitPoints: z.literal('spentCharges') }),
]);

/** Was am Bogen rechnet, ohne Wachstum nach Stufe; Tiergestalt und Gefährten gibt es nur bei Fähigkeiten. */
const itemEffectSchema = effectSchema.refine(
  (effect) =>
    effect.wildShape === undefined && effect.companion === undefined && effect.per === undefined && !hasScale(effect),
  { message: 'Gegenstände kennen keine Werte nach Stufe oder Attribut, keine Tiergestalt und keine Gefährten' },
);

/**
 * Eine Eigenschaft zum Benutzen, mit eigenem Namen: ein Zauber (`spell`, auf Wunsch mit festem Grad, SG und Angriff),
 * Wirkungen (`actions`) oder eine dauerhafte Änderung (`adjustment`); ohne alles zählt sie nur die Kosten.
 */
export const powerSchema = z
  .strictObject({
    name,
    spell: name.optional(),
    level: z.int().min(0).max(MAX_SPELL_LEVEL).optional(),
    saveDc: z.int().min(1).max(MAX_DC).optional(),
    attackBonus: z.int().min(-MAX_ATTACK_BONUS).max(MAX_ATTACK_BONUS).optional(),
    actions: z.array(itemActionSchema).max(MAX_COUNT).optional(),
    adjustment: itemEffectSchema.optional(),
    cost: costSchema.default('free'),
    /** Ein eigener Vorrat ohne Ladungen: `{ count: 1, recharge: dawn }` */
    uses: z.strictObject({ count: z.int().min(1).max(MAX_COUNT), recharge: z.enum(RECHARGE_TRIGGERS) }).optional(),
  })
  .refine((power) => [power.spell, power.actions, power.adjustment].filter((part) => part !== undefined).length <= 1, {
    message: 'höchstens eins von spell, actions oder adjustment angeben',
  })
  .refine(
    (power) =>
      power.spell !== undefined || [power.level, power.saveDc, power.attackBonus].every((part) => part === undefined),
    { message: 'level, saveDc und attackBonus gelten nur zusammen mit spell' },
  )
  .refine((power) => power.adjustment?.when === undefined, { message: 'adjustment gilt ohne when' });

/** Die optionalen Felder, die ein Gegenstand über seine Werte hinaus haben darf */
export const itemMechanicsFields = {
  /** Wirkt angelegt und, wenn verlangt, eingestimmt; `when` wie bei Fähigkeiten, `thisWeapon` nur für diese Waffe */
  effects: z.array(itemEffectSchema).max(MAX_COUNT).optional(),
  powers: z.array(powerSchema).max(MAX_COUNT).optional(),
  toggles: z.array(toggleSchema).max(MAX_COUNT).optional(),
  grants: z
    .strictObject({
      savingThrows: z.array(z.enum(ABILITIES)).max(ABILITIES.length).default([]),
      skills: z.array(z.enum(SKILLS)).max(SKILLS.length).default([]),
      /** Wie im Klassentext: „Langbogen, Kurzbogen“ */
      weapons: z.array(shortText).max(MAX_COUNT).default([]),
    })
    .optional(),
  /** Sorten, eine wird beim Hinzufügen gewählt; ihre Werte kommen zu den festen dazu. */
  variants: z
    .array(
      z.strictObject({
        name,
        effects: z.array(itemEffectSchema).max(MAX_COUNT).default([]),
        powers: z.array(powerSchema).max(MAX_COUNT).default([]),
      }),
    )
    .min(2)
    .max(MAX_COUNT)
    .optional(),
  /** Zauber und Grad wählt man beim Hinzufügen (Zauberschriftrolle). */
  spellScroll: z.literal(true).optional(),
  /** Die Grundrüstung verliert Nachteil beim Schleichen und Stärkevoraussetzung (Mithral). */
  unhinderedArmor: z.literal(true).optional(),
};
