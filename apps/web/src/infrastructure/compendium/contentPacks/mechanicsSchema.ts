import {
  ABILITIES,
  ARMOR_CONDITIONS,
  DAMAGE_TYPES,
  EFFECT_SCALINGS,
  FEAT_CATEGORIES,
  RECHARGE_TRIGGERS,
  WEAPON_CONDITIONS,
} from '@dnd/domain';
import { z } from 'zod';

const MAX_NAME_LENGTH = 80;
const MAX_COUNT = 20;
const MAX_BONUS = 30;
const MAX_LEVEL = 20;

const name = z.string().trim().min(1).max(MAX_NAME_LENGTH);
const bonus = z.number().min(-MAX_BONUS).max(MAX_BONUS);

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
    /** Nur einige Optionen der Liste, z. B. die Kampfstile des Paladins */
    names: z.array(name).min(1).optional(),
    count: countSchema,
    /** Mit jedem Stufenaufstieg darf eine Wahl getauscht werden. */
    swappable: z.boolean().default(false),
  })
  .refine(
    (choice) => [choice.from, choice.feats, choice.expertise].filter((source) => source !== undefined).length === 1,
    { message: 'genau eins von from, feats oder expertise angeben' },
  );

const WEAPON_VALUES = ['weaponAttack', 'weaponDamage'] as const;

/** Eine Wirkung: genau ein Wert, auf Wunsch mit Bedingung (`when`) und Wachstum (`per`) */
export const effectSchema = z
  .strictObject({
    armorClass: bonus.optional(),
    speed: bonus.optional(),
    hitPointMaximum: bonus.optional(),
    initiative: bonus.optional(),
    savingThrows: bonus.optional(),
    attackRolls: bonus.optional(),
    weaponAttack: bonus.optional(),
    weaponDamage: bonus.optional(),
    armorClassFormula: z
      .strictObject({ base: z.int().min(0).max(MAX_BONUS), abilities: z.array(z.enum(ABILITIES)).max(3) })
      .optional(),
    resistance: z.union([z.enum(DAMAGE_TYPES), z.literal('all')]).optional(),
    when: z.enum([...ARMOR_CONDITIONS, ...WEAPON_CONDITIONS]).optional(),
    per: z.enum(EFFECT_SCALINGS).optional(),
  })
  .refine((effect) => valueKeysOf(effect).length === 1, {
    message: 'genau einen Wert angeben (z. B. armorClass: 1)',
  })
  .refine((effect) => weaponConditionFits(effect), {
    message: 'weaponAttack/weaponDamage brauchen when: rangedWeapon, meleeWeapon oder oneHandedMeleeWeapon',
  });

export type PackEffect = z.infer<typeof effectSchema>;

function valueKeysOf(effect: Record<string, unknown>): string[] {
  return Object.keys(effect).filter((key) => key !== 'when' && key !== 'per' && effect[key] !== undefined);
}

/** Waffenwerte gelten nur mit Waffenbedingung, alle anderen nur ohne */
function weaponConditionFits(effect: {
  readonly weaponAttack?: number;
  readonly weaponDamage?: number;
  readonly when?: string;
}): boolean {
  const forWeapons = WEAPON_VALUES.some((key) => effect[key] !== undefined);
  const weaponCondition = (WEAPON_CONDITIONS as readonly string[]).includes(effect.when ?? '');
  return forWeapons === weaponCondition;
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

/** Die optionalen Felder für Wahl, Wirkung und Anwendungen, die jede Fähigkeit haben darf */
export const mechanicsFields = {
  choice: choiceSchema.optional(),
  effects: z.array(effectSchema).max(MAX_COUNT).optional(),
  uses: usesSchema.optional(),
};
