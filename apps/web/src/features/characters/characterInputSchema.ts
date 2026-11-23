import {
  ABILITIES,
  D20_TESTS,
  MAX_ADJUSTMENTS,
  MAX_ADJUSTMENT_NAME_LENGTH,
  NUMERIC_STATS,
  ABILITY_SCORE_METHODS,
  type CharacterBuild,
  CREATURE_SIZES,
  EDITIONS,
  type Edition,
  HIT_DICE,
  MAX_CHARACTER_LEVEL,
  MAX_CHARACTER_NAME_LENGTH,
  SKILLS,
  SPELLCASTING_PROGRESSIONS,
} from '@dnd/domain';
import { z } from 'zod';

const MAX_NAME_LENGTH = 80;
const MAX_ID_LENGTH = 160;
const MAX_TEXT_LENGTH = 200;
const MAX_SPEED = 60;
const MAX_SCORE = 30;
const MAX_INCREASE = 3;

export const nameSchema = z.string().trim().min(1).max(MAX_NAME_LENGTH);
const name = nameSchema;
const ability = z.enum(ABILITIES);
export const skillsSchema = z.array(z.enum(SKILLS)).max(SKILLS.length);
const skill = z.enum(SKILLS);
export const compendiumIdSchema = z.string().min(1).max(MAX_ID_LENGTH);
const increases = z.partialRecord(ability, z.int().min(0).max(MAX_INCREASE));

const compendiumChoice = z.strictObject({
  source: z.literal('compendium'),
  id: z.string().min(1).max(MAX_ID_LENGTH),
  name,
});

/** Ein Eintrag aus dem Kompendium oder ein eigener (freier Modus) mit den Feldern, die der Aufbau braucht */
const choiceOf = <T extends z.ZodType>(custom: T) =>
  z.discriminatedUnion('source', [compendiumChoice, z.strictObject({ source: z.literal('custom'), entry: custom })]);

const customSpecies = z.strictObject({
  name,
  sizes: z.array(z.enum(CREATURE_SIZES)).min(1).max(CREATURE_SIZES.length),
  speed: z.number().positive().max(MAX_SPEED),
  abilityScoreIncrease: z
    .strictObject({
      fixed: increases,
      choice: z
        .strictObject({ count: z.int().min(1).max(ABILITIES.length), amount: z.int().min(1).max(MAX_INCREASE) })
        .nullable(),
    })
    .nullable(),
});

const customClass = z.strictObject({
  name,
  hitDie: z.union(HIT_DICE.map((die) => z.literal(die))),
  savingThrows: z.array(ability).max(ABILITIES.length),
  skillChoice: z.strictObject({ count: z.int().min(0).max(SKILLS.length), options: z.array(skill).max(SKILLS.length) }),
  spellcasting: z.strictObject({ ability, progression: z.enum(SPELLCASTING_PROGRESSIONS) }).nullable(),
});

const customBackground = z.strictObject({
  name,
  skillProficiencies: z.array(skill).max(SKILLS.length),
  abilityScores: z.array(ability).max(ABILITIES.length),
  feat: z.string().trim().min(1).max(MAX_TEXT_LENGTH).nullable(),
});

/** Die Attributswerterhöhung (ein oder zwei Attribute) oder ein Talent mit höchstens einem Attribut */
export const levelFeatSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('abilityScoreImprovement'), abilities: z.array(ability).min(1).max(2) }),
  z.strictObject({ kind: z.literal('feat'), id: compendiumIdSchema, name, ability: ability.nullable() }),
]);

export const hitPointRollSchema = z
  .int()
  .min(1)
  .max(Math.max(...HIT_DICE))
  .nullable();

const classLevelUp = z.strictObject({
  level: z.int().min(1).max(MAX_CHARACTER_LEVEL),
  hitPointRoll: hitPointRollSchema,
  feat: levelFeatSchema.nullable(),
  skills: skillsSchema,
});

const MAX_PICKS = 30;
const MAX_FEATURE_CHOICES = 60;
const MAX_ADJUSTMENT = 30;

/** Was zu Merkmalen gewählt ist; ob es zu den Regeln passt, prüft der Use Case. */
export const featureSelectionsSchema = z
  .array(
    z.strictObject({
      featureId: compendiumIdSchema,
      picks: z
        .array(z.strictObject({ id: compendiumIdSchema, name, level: z.int().min(0).max(9).optional() }))
        .max(MAX_PICKS),
    }),
  )
  .max(MAX_FEATURE_CHOICES);

/** Eigene Anpassungen: ein fester Bonus auf einen Wert oder auf W20-Würfe */
export const adjustmentChangeSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('stat'),
    stat: z.enum(NUMERIC_STATS),
    operation: z.literal('add'),
    value: z.int().min(-MAX_ADJUSTMENT).max(MAX_ADJUSTMENT),
  }),
  z.strictObject({
    kind: z.literal('d20Bonus'),
    scope: z.strictObject({ test: z.enum(D20_TESTS).optional(), ability: ability.optional(), skill: skill.optional() }),
    amount: z.int().min(-MAX_ADJUSTMENT).max(MAX_ADJUSTMENT),
  }),
]);

export const adjustmentNameSchema = z.string().trim().min(1).max(MAX_ADJUSTMENT_NAME_LENGTH);

const buildSchema = z.strictObject({
  species: choiceOf(customSpecies).nullable(),
  subspecies: z.strictObject({ id: z.string().min(1).max(MAX_ID_LENGTH), name }).nullable(),
  classes: z
    .array(
      z.strictObject({
        characterClass: choiceOf(customClass),
        level: z.int().min(1).max(MAX_CHARACTER_LEVEL),
        subclass: name.nullable(),
        levelUps: z.array(classLevelUp).max(MAX_CHARACTER_LEVEL),
      }),
    )
    .max(MAX_CHARACTER_LEVEL),
  background: choiceOf(customBackground).nullable(),
  abilityScoreMethod: z.enum(ABILITY_SCORE_METHODS),
  baseAbilityScores: z.record(ability, z.int().min(1).max(MAX_SCORE)),
  speciesIncreases: z.array(ability).max(ABILITIES.length),
  reassignedSpeciesIncreases: increases.nullable(),
  backgroundIncreases: increases,
  classSkills: z.array(skill).max(SKILLS.length),
  extraSkills: z.array(skill).max(SKILLS.length),
  featureChoices: featureSelectionsSchema,
  adjustments: z
    .array(
      z.strictObject({
        id: z.string().min(1).max(MAX_ID_LENGTH),
        name: adjustmentNameSchema,
        change: adjustmentChangeSchema,
      }),
    )
    .max(MAX_ADJUSTMENTS),
});

const MAX_STARTING_SPELLS = 40;

const characterInputSchema = z.strictObject({
  name: z.string().trim().min(1).max(MAX_CHARACTER_NAME_LENGTH),
  edition: z.enum(EDITIONS),
  build: buildSchema,
  /** Nur beim Anlegen: Zaubertricks und Zauber der ersten Stufe; beim Bearbeiten bleiben die Zauber, wie sie sind. */
  spells: z.array(compendiumIdSchema).max(MAX_STARTING_SPELLS).default([]),
});

export interface CharacterInput {
  readonly name: string;
  readonly edition: Edition;
  readonly build: CharacterBuild;
  readonly spells: readonly string[];
}

/** Prüft die Eingabe des Wizards auf ihre Form; ob sie zu den Regeln passt, prüft der Use Case. */
export function parseCharacterInput(value: unknown): CharacterInput | null {
  const parsed = characterInputSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}
