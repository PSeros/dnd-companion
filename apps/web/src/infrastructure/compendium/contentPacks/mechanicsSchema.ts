import {
  ABILITIES,
  ARMOR_CONDITIONS,
  CREATURE_THREATS,
  D20_TESTS,
  D20_THREATS,
  DAMAGE_TYPES,
  EFFECT_CONDITIONS,
  EFFECT_SCALINGS,
  FEAT_CATEGORIES,
  MAX_SPELL_LEVEL,
  RECHARGE_TRIGGERS,
  SPELLCASTING_CLASSES,
  REST_KINDS,
  SKILLS,
  STAT_OPERATIONS,
  WEAPON_CONDITIONS,
} from '@dnd/domain';
import { z } from 'zod';

const MAX_NAME_LENGTH = 80;
const MAX_COUNT = 20;
const MAX_BONUS = 30;
const MAX_LEVEL = 20;

const name = z.string().trim().min(1).max(MAX_NAME_LENGTH);
const bonus = z.number().min(-MAX_BONUS).max(MAX_BONUS);
const level = z.coerce.number().int().min(1).max(MAX_LEVEL);
const DICE = /^-?\d+W\d+$/;
const dice = z.string().regex(DICE);

/** Eine Zahl nach Stufe (`{ steps: { 1: 2, 9: 3 } }`) oder nach Attributsmodifikator (`{ ability: charisma }`) */
export const numberScaleSchema = z.union([
  z.strictObject({ steps: z.record(level, bonus) }),
  z.strictObject({ ability: z.enum(ABILITIES), minimum: z.int().min(-5).max(MAX_BONUS).default(0) }),
]);
/** Würfel nach Stufe: `{ steps: { 1: 1W6, 5: 1W8 } }` */
export const diceScaleSchema = z.strictObject({ steps: z.record(level, dice) });

const scalableNumber = z.union([bonus, numberScaleSchema]);

const MAX_ABILITY_SCORE = 30;

/** Ein Attributswert: `{ ability: constitution, value: 19, operation: atLeast }`; `maximum` nur bei `add` (Ionenstein) */
const abilityScoreSchema = z
  .strictObject({
    ability: z.enum(ABILITIES),
    value: z.int().min(-MAX_ABILITY_SCORE).max(MAX_ABILITY_SCORE),
    operation: z.enum(STAT_OPERATIONS).default('add'),
    maximum: z.int().min(1).max(MAX_ABILITY_SCORE).optional(),
  })
  .refine((score) => score.maximum === undefined || score.operation === 'add', {
    message: 'maximum gilt nur mit operation add',
  });

/**
 * Zusatzwürfel bei Waffentreffern; ohne `type` in der Schadensart der Waffe. Nur gegen eine Kreaturenart (`against`)
 * oder bei einer natürlichen 20 steht er als Hinweis am Angriff.
 */
const weaponDiceFields = {
  type: z.enum(DAMAGE_TYPES).optional(),
  against: z.enum(CREATURE_THREATS).optional(),
  onNatural20: z.literal(true).optional(),
};
const scalableD20 = z.union([bonus, dice, numberScaleSchema, diceScaleSchema]);

/** Für welche W20-Würfe; jedes Feld schränkt ein, `{}` = alle. `against`: nur gegen das (Hinweis am Bogen). */
export const scopeSchema = z.strictObject({
  test: z.enum(D20_TESTS).optional(),
  ability: z.enum(ABILITIES).optional(),
  skill: z.enum(SKILLS).optional(),
  against: z.enum(D20_THREATS).optional(),
});

const MAX_SPEED = 300;
/** `fly: 18` oder `climb: walking` (so schnell wie zu Fuß) */
const movementValue = z.union([z.int().min(1).max(MAX_SPEED), z.literal('walking')]);

const MAX_RANGE = 300;
const range = z.number().min(0).max(MAX_RANGE);
const MAX_D20 = 20;

/** Einer oder eine Liste: `resistance: fire` oder `resistance: [fire, cold]` */
function oneOrMore<T extends z.ZodType>(schema: T) {
  return z.union([schema, z.array(schema).min(1).max(MAX_COUNT)]);
}

/** `count: 2`, `count: { column: Bekannte Anrufungen }` oder `count: { steps: { 3: 2, 10: 3 } }` */
const countSchema = z.union([
  z.int().min(0).max(MAX_COUNT),
  z.strictObject({ column: name }),
  z.strictObject({ steps: z.record(z.coerce.number().int().min(1).max(MAX_LEVEL), z.int().min(0).max(MAX_COUNT)) }),
]);

/** Woraus gewählt wird: eine Optionsliste (`from`), Talente einer Kategorie (`feats`) oder Expertise */
export const choiceSchema = z
  .strictObject({
    from: name.optional(),
    feats: z.enum(FEAT_CATEGORIES).optional(),
    expertise: z.literal(true).optional(),
    /** Übung in Fertigkeiten: aus dieser Liste oder `any` */
    skills: z.union([z.array(z.enum(SKILLS)).min(1), z.literal('any')]).optional(),
    /** Übung im Rettungswurf des gewählten Attributs (Widerstandsfähig): aus dieser Liste oder `any` */
    savingThrows: z.union([z.array(z.enum(ABILITIES)).min(1), z.literal('any')]).optional(),
    /**
     * Zauber aus einer Klassenliste (Eingeweihter der Magie): `lists`, Zaubertricks, Zauber des Grades `level`
     * (Standard 1); `abilities` zur Wahl, sonst das Attribut der Liste
     */
    spells: z
      .strictObject({
        lists: z.array(z.enum(SPELLCASTING_CLASSES)).min(1).max(SPELLCASTING_CLASSES.length),
        abilities: z.array(z.enum(ABILITIES)).min(1).optional(),
        cantrips: z.int().min(0).max(MAX_COUNT),
        spells: z.int().min(0).max(MAX_COUNT),
        level: z.int().min(1).max(9).default(1),
      })
      .optional(),
    /** Nur einige Optionen der Liste, z. B. die Kampfstile des Paladins */
    names: z.array(name).min(1).optional(),
    /** Bei `spells` ergibt sich die Anzahl aus der Wahl selbst. */
    count: countSchema.optional(),
    /** Mit jedem Stufenaufstieg darf eine Wahl getauscht werden. */
    swappable: z.boolean().default(false),
  })
  .refine(
    (choice) =>
      [choice.from, choice.feats, choice.expertise, choice.skills, choice.savingThrows, choice.spells].filter(
        (source) => source !== undefined,
      ).length === 1,
    { message: 'genau eins von from, feats, expertise, skills, savingThrows oder spells angeben' },
  )
  .refine((choice) => choice.spells !== undefined || choice.count !== undefined, { message: 'count fehlt' });

const WEAPON_VALUES = ['weaponAttack', 'weaponDamage'] as const;

const WILD_SHAPE_VALUES = [
  'maxChallenge',
  'armorClass',
  'temporaryHitPoints',
  'forms',
  'savingThrow',
  'slotHealing',
] as const;

/**
 * Was ein Merkmal an der Tiergestalt ändert, genau eins davon: `maxChallenge: { divisor: 3, minimum: 1 }`,
 * `armorClass: { base: 13, ability: wisdom }`, `temporaryHitPoints: 3` (× Druidenstufe),
 * `forms: [Luftelementar, …], cost: 2`, `savingThrow: constitution, bonus: wisdom` oder `slotHealing: 8` (1W8 je Grad).
 */
/** Würfelgrößen für `slotHealing` (Kampf-Tiergestalt: 8) */
const HEALING_DICE = [4, 6, 8, 10, 12] as const;

export const wildShapeSchema = z
  .strictObject({
    maxChallenge: z
      .strictObject({ divisor: z.int().min(1).max(MAX_LEVEL), minimum: z.number().min(0).max(MAX_BONUS).default(0) })
      .optional(),
    armorClass: z.strictObject({ base: z.int().min(0).max(MAX_BONUS), ability: z.enum(ABILITIES) }).optional(),
    temporaryHitPoints: z.int().min(1).max(MAX_COUNT).optional(),
    forms: z.array(name).min(1).max(MAX_COUNT).optional(),
    cost: z.int().min(1).max(MAX_COUNT).optional(),
    savingThrow: z.enum(ABILITIES).optional(),
    bonus: z.enum(ABILITIES).optional(),
    slotHealing: z.union(HEALING_DICE.map((die) => z.literal(die))).optional(),
  })
  .refine((effect) => WILD_SHAPE_VALUES.filter((key) => effect[key] !== undefined).length === 1, {
    message: 'genau eins von maxChallenge, armorClass, temporaryHitPoints, forms, savingThrow oder slotHealing angeben',
  })
  .refine((effect) => effect.cost === undefined || effect.forms !== undefined, {
    message: 'cost gilt nur zusammen mit forms',
  })
  .refine((effect) => (effect.savingThrow === undefined) === (effect.bonus === undefined), {
    message: 'savingThrow braucht bonus (das Attribut, dessen Modifikator dazukommt)',
  });

/**
 * Eine Wirkung: genau ein Wert, auf Wunsch mit Bedingung (`when`) und Wachstum (`per` multipliziert, eine Skala im Wert
 * ersetzt ihn)
 */
export const effectSchema = z
  .strictObject({
    armorClass: scalableNumber.optional(),
    speed: scalableNumber.optional(),
    hitPointMaximum: scalableNumber.optional(),
    initiative: scalableNumber.optional(),
    savingThrows: scalableNumber.optional(),
    attackRolls: scalableNumber.optional(),
    weaponAttack: bonus.optional(),
    weaponDamage: bonus.optional(),
    armorClassFormula: z
      .strictObject({ base: z.int().min(0).max(MAX_BONUS), abilities: z.array(z.enum(ABILITIES)).max(3) })
      .optional(),
    resistance: z.union([z.enum(DAMAGE_TYPES), z.literal('all')]).optional(),
    immunity: z.enum(DAMAGE_TYPES).optional(),
    conditionImmunity: z.enum(EFFECT_CONDITIONS).optional(),
    fly: movementValue.optional(),
    climb: movementValue.optional(),
    swim: movementValue.optional(),
    burrow: movementValue.optional(),
    darkvision: range.optional(),
    blindsight: range.optional(),
    tremorsense: range.optional(),
    truesight: range.optional(),
    advantage: scopeSchema.optional(),
    disadvantage: scopeSchema.optional(),
    halfProficiency: scopeSchema.extend({ rounding: z.enum(['down', 'up']).default('down') }).optional(),
    minimumRoll: scopeSchema
      .extend({ value: z.int().min(2).max(MAX_D20), proficientOnly: z.boolean().default(false) })
      .optional(),
    criticalRange: z.int().min(2).max(MAX_D20).optional(),
    healingBonus: z
      .strictObject({
        base: z.int().min(0).max(MAX_BONUS).default(0),
        perSpellLevel: z.int().min(0).max(MAX_BONUS).default(0),
        slotOnly: z.literal(true).optional(),
      })
      .optional(),
    maximumHealing: z.literal(true).optional(),
    weaponDice: z.strictObject({ dice, ...weaponDiceFields }).optional(),
    abilityScore: abilityScoreSchema.optional(),
    wildShape: wildShapeSchema.optional(),
    companion: z.strictObject({ hitPointsPerLevel: z.int().min(1).max(MAX_COUNT) }).optional(),
    when: z.enum([...ARMOR_CONDITIONS, ...WEAPON_CONDITIONS]).optional(),
    per: z.enum(EFFECT_SCALINGS).optional(),
  })
  .refine((effect) => valueKeysOf(effect).length === 1, {
    message: 'genau einen Wert angeben (z. B. armorClass: 1)',
  })
  .refine((effect) => effect.wildShape === undefined || (effect.when === undefined && effect.per === undefined), {
    message: 'wildShape gilt ohne when und per',
  })
  .refine((effect) => effect.companion === undefined || (effect.when === undefined && effect.per === undefined), {
    message: 'companion gilt ohne when und per',
  })
  .refine((effect) => weaponConditionFits(effect), {
    message:
      'weaponAttack/weaponDamage brauchen when mit einer Waffenbedingung, weaponDice darf eine haben, alle anderen nicht',
  })
  .refine((effect) => effect.per === undefined || !hasScale(effect), {
    message: 'per und ein Wert nach Stufe oder Attribut schließen sich aus',
  });

export type PackEffect = z.infer<typeof effectSchema>;

const NOT_VALUES = new Set(['when', 'per']);

function valueKeysOf(effect: Record<string, unknown>): string[] {
  return Object.keys(effect).filter((key) => !NOT_VALUES.has(key) && effect[key] !== undefined);
}

export function hasScale(effect: Record<string, unknown>): boolean {
  return Object.values(effect).some((value) => typeof value === 'object' && value !== null && isScale(value));
}

/** `armorClassFormula` und `abilityScore` nennen auch ein Attribut, sind aber feste Werte. */
function isScale(value: object): boolean {
  return 'steps' in value || ('ability' in value && !('base' in value) && !('value' in value));
}

/** Waffenwerte gelten nur mit Waffenbedingung, Zusatzwürfel mit oder ohne, alle anderen nur ohne */
function weaponConditionFits(effect: {
  readonly weaponAttack?: number;
  readonly weaponDamage?: number;
  readonly weaponDice?: unknown;
  readonly when?: string;
}): boolean {
  const weaponCondition = (WEAPON_CONDITIONS as readonly string[]).includes(effect.when ?? '');
  if (WEAPON_VALUES.some((key) => effect[key] !== undefined)) {
    return weaponCondition;
  }
  return effect.weaponDice !== undefined ? effect.when === undefined || weaponCondition : !weaponCondition;
}

/** `uses: { count: proficiencyBonus, recharge: longRest }` – Anzahl als Zahl, Übungsbonus oder Attribut */
export const usesSchema = z.strictObject({
  count: z.union([
    z.int().min(1).max(MAX_COUNT),
    z.literal('proficiencyBonus'),
    z.strictObject({
      ability: z.enum(ABILITIES),
      bonus: z.int().min(-5).max(MAX_COUNT).default(0),
      minimum: z.int().min(0).max(MAX_COUNT).default(1),
    }),
  ]),
  recharge: z.enum(RECHARGE_TRIGGERS),
});

const MAX_ROUNDS = 14400;
const MAX_HEALING = 1000;
const ROLL_DICE = /^\d{1,2}W\d{1,3}$/;

/**
 * Was eine Wirkung ändert; leer ist sie nur ein Zeichen mit Dauer (Todesschutz). Zahlen und Würfel dürfen nach Stufe
 * wachsen oder einem Attributsmodifikator folgen.
 */
export const changesSchema = z.strictObject({
  attackRolls: scalableD20.optional(),
  savingThrows: scalableD20.optional(),
  armorClass: scalableNumber.optional(),
  speed: scalableNumber.optional(),
  hitPointMaximum: scalableNumber.optional(),
  resistance: oneOrMore(z.union([z.enum(DAMAGE_TYPES), z.literal('all')])).optional(),
  conditionImmunity: oneOrMore(z.enum(EFFECT_CONDITIONS)).optional(),
  advantage: oneOrMore(scopeSchema).optional(),
  disadvantage: oneOrMore(scopeSchema).optional(),
  fly: movementValue.optional(),
  climb: movementValue.optional(),
  swim: movementValue.optional(),
  burrow: movementValue.optional(),
  /** Zusatzwürfel bei jedem Waffentreffer; ohne `type` in der Schadensart der Waffe, ohne `when` bei jeder Waffe */
  weaponDice: z
    .strictObject({
      dice: z.union([dice, diceScaleSchema]),
      ...weaponDiceFields,
      when: z.enum(WEAPON_CONDITIONS).optional(),
    })
    .optional(),
  /** Bonus auf Angriff und Schaden mit passenden Waffen (Kampfrausch) */
  weapon: z
    .strictObject({ attack: bonus.default(0), damage: scalableNumber.default(0), when: z.enum(WEAPON_CONDITIONS) })
    .optional(),
});

export type PackChanges = z.infer<typeof changesSchema>;

/** Dazu der Zustand, den die Wirkung legt (Unsichtbarkeit) */
const applySchema = changesSchema.extend({ condition: z.enum(EFFECT_CONDITIONS).optional() });

const ACTION_KINDS = ['apply', 'heal', 'temporaryHitPoints', 'summon', 'cure'] as const;

const fixedAmount = z.int().min(1).max(MAX_HEALING);

/** `spellcasting`: der Modifikator, mit dem der Zauber gewirkt wird; `half`: nur die Hälfte zählt (Vampirgriff) */
const rollSchema = z.strictObject({
  dice: z.string().regex(ROLL_DICE).optional(),
  /** Würfel ab dieser Klassenstufe */
  diceByLevel: z.record(level, z.string().regex(ROLL_DICE)).optional(),
  bonus: z.int().min(0).max(MAX_HEALING).optional(),
  perLevel: z.int().min(0).max(MAX_COUNT).optional(),
  dicePerSlotAbove: z.int().min(0).max(MAX_COUNT).optional(),
  bonusPerSlotAbove: z.int().min(0).max(MAX_HEALING).optional(),
  ability: z.enum([...ABILITIES, 'spellcasting']).optional(),
  half: z.literal(true).optional(),
});

/** Eine ausgelöste Wirkung: genau eins von `apply`, `heal`, `temporaryHitPoints`, `summon` oder `cure` */
export const actionSchema = z
  .strictObject({
    targets: z
      .strictObject({
        /** `any`: jede Kreatur deiner Wahl */
        allies: z.union([z.int().min(1).max(MAX_COUNT), z.literal('any')]).default(1),
        perSlotAbove: z.int().min(0).max(MAX_COUNT).default(0),
        /** Reichweite „Selbst“ */
        self: z.literal(true).optional(),
      })
      .optional(),
    duration: z
      .strictObject({
        concentration: z.boolean().default(false),
        rounds: z.int().min(1).max(MAX_ROUNDS).optional(),
        endsOnRest: z.enum(REST_KINDS).optional(),
        /** Endet, sobald das Ziel keine temporären TP mehr hat (Rüstung von Agathys) */
        whileTemporaryHitPoints: z.literal(true).optional(),
      })
      .refine((duration) => duration.rounds === undefined || duration.endsOnRest === undefined, {
        message: 'rounds und endsOnRest schließen sich aus',
      })
      .optional(),
    apply: applySchema.optional(),
    /** Genau eine davon wird beim Wirken gewählt. */
    variants: z
      .array(z.strictObject({ name, apply: changesSchema }))
      .min(2)
      .max(MAX_COUNT)
      .optional(),
    /** Ab diesem Platz-Grad gelten diese Werte statt `apply`. */
    higherSlots: z
      .array(z.strictObject({ minSlot: z.int().min(2).max(MAX_SPELL_LEVEL), apply: changesSchema }))
      .max(MAX_SPELL_LEVEL)
      .optional(),
    heal: z
      .union([
        z.literal('entered'),
        fixedAmount,
        z.strictObject({ amount: fixedAmount, perSlotAbove: z.int().min(0).max(MAX_HEALING) }),
      ])
      .optional(),
    temporaryHitPoints: z
      .union([
        z.literal('entered'),
        z.strictObject({
          perLevel: z.int().min(0).max(MAX_COUNT).default(1),
          ability: z.enum(ABILITIES).optional(),
          base: z.int().min(0).max(MAX_HEALING).optional(),
          perSlotAbove: z.int().min(0).max(MAX_HEALING).optional(),
        }),
      ])
      .optional(),
    /** Was für ein eingetipptes heal oder temporaryHitPoints zu würfeln ist; der Dialog zeigt es an. */
    roll: rollSchema.optional(),
    summon: z
      .strictObject({
        creatures: z.array(name).min(1).max(MAX_COUNT),
        count: z.int().min(1).max(MAX_COUNT).default(1),
        /** Neu gewirkt ersetzt der Eintrag, was er selbst gerufen hat (es gibt nur einen Vertrauten). */
        exclusive: z.boolean().default(false),
        perSlotAbove: z.int().min(0).max(MAX_COUNT).optional(),
      })
      .optional(),
    /** Beendet die Zustände: alle oder, mit `pick: one`, den beim Wirken gewählten */
    cure: z
      .strictObject({
        conditions: z.array(z.enum(EFFECT_CONDITIONS)).min(1).max(EFFECT_CONDITIONS.length),
        pick: z.enum(['one', 'all']).default('all'),
      })
      .optional(),
  })
  .refine((action) => ACTION_KINDS.filter((kind) => action[kind] !== undefined).length === 1, {
    message: 'genau eins von apply, heal, temporaryHitPoints, summon oder cure angeben',
  })
  .refine(
    (action) => action.roll === undefined || action.heal === 'entered' || action.temporaryHitPoints === 'entered',
    {
      message: 'roll gehört zu heal: entered oder temporaryHitPoints: entered',
    },
  )
  .refine((action) => (action.summon === undefined) === (action.targets !== undefined), {
    message: 'apply, heal, temporaryHitPoints und cure brauchen targets, summon kommt ohne aus',
  })
  .refine(
    (action) =>
      action.apply !== undefined ||
      [action.duration, action.variants, action.higherSlots].every((field) => field === undefined),
    { message: 'duration, variants und higherSlots gelten nur zusammen mit apply' },
  );

/** Ein Schalter für Waffenangriffe: `{ weaponAttack: -2, weaponDamage: 4, when: rangedWeapon }` */
const weaponToggleSchema = z
  .strictObject({
    weaponAttack: bonus.optional(),
    weaponDamage: bonus.optional(),
    when: z.enum(WEAPON_CONDITIONS),
  })
  .refine((toggle) => toggle.weaponAttack !== undefined || toggle.weaponDamage !== undefined, {
    message: 'weaponAttack oder weaponDamage angeben',
  });

/** Oder beliebige Werte wie bei einer Wirkung, ohne Wachstum: `{ apply: { conditionImmunity: [charmed] } }` */
export const toggleSchema = z.union([
  weaponToggleSchema,
  z
    .strictObject({ apply: changesSchema })
    .refine((toggle) => !hasScale(toggle.apply) && !Object.values(toggle.apply).some(hasNestedScale), {
      message: 'Schalter kennen keine Werte nach Stufe oder Attribut',
    }),
]);

function hasNestedScale(value: unknown): boolean {
  return (
    typeof value === 'object' && value !== null && !Array.isArray(value) && hasScale(value as Record<string, unknown>)
  );
}

/** Wie oft ein gewährter Zauber geht: Anzahl, Übungsbonus, beliebig oft oder aus einer Klassenressource */
const grantedUsesSchema = z.union([
  z.int().min(1).max(MAX_COUNT),
  z.literal('proficiencyBonus'),
  z.literal('atWill'),
  z.strictObject({ resource: name }),
]);

export const grantsSchema = z.strictObject({
  spells: z
    .array(
      z.strictObject({
        name,
        uses: grantedUsesSchema.default(1),
        recharge: z.enum(RECHARGE_TRIGGERS).default('longRest'),
        /** Erst ab dieser Stufe (Klassenstufe, sonst Charakterstufe) */
        minLevel: z.int().min(1).max(MAX_LEVEL).optional(),
      }),
    )
    .max(MAX_COUNT)
    .default([]),
  /** Immer vorbereitet ab Klassenstufe: `{ 3: [Segnen, Wunden heilen], 5: [Beistand] }` */
  preparedSpells: z.record(level, z.array(name).min(1).max(MAX_COUNT)).optional(),
  savingThrows: z.array(z.enum(ABILITIES)).max(ABILITIES.length).default([]),
  skills: z.array(z.enum(SKILLS)).max(SKILLS.length).optional(),
});

/** Was auch ein Zauber haben darf */
export const actionsField = { actions: z.array(actionSchema).max(MAX_COUNT).optional() };

/** Die optionalen Felder für Wahl, Wirkung und Anwendungen, die jede Fähigkeit haben darf */
export const mechanicsFields = {
  choice: choiceSchema.optional(),
  effects: z.array(effectSchema).max(MAX_COUNT).optional(),
  uses: usesSchema.optional(),
  ...actionsField,
  toggles: z.array(toggleSchema).max(MAX_COUNT).optional(),
  grants: grantsSchema.optional(),
  /** Auslösen kostet Punkte einer Klassenressource statt eigener Anwendungen; `entered`: so viele wie eingetippt */
  cost: z
    .strictObject({ pool: name, amount: z.union([z.int().min(1).max(MAX_HEALING), z.literal('entered')]).default(1) })
    .optional(),
};
