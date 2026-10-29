import {
  ABILITIES,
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

const name = z.string().trim().min(1).max(MAX_NAME_LENGTH);
const ability = z.enum(ABILITIES);
const skill = z.enum(SKILLS);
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

const buildSchema = z.strictObject({
  species: choiceOf(customSpecies).nullable(),
  subspecies: z.strictObject({ id: z.string().min(1).max(MAX_ID_LENGTH), name }).nullable(),
  classes: z
    .array(
      z.strictObject({
        characterClass: choiceOf(customClass),
        level: z.int().min(1).max(MAX_CHARACTER_LEVEL),
        subclass: name.nullable(),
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
});

const characterInputSchema = z.strictObject({
  name: z.string().trim().min(1).max(MAX_CHARACTER_NAME_LENGTH),
  edition: z.enum(EDITIONS),
  build: buildSchema,
});

export interface CharacterInput {
  readonly name: string;
  readonly edition: Edition;
  readonly build: CharacterBuild;
}

/** Prüft die Eingabe des Wizards auf ihre Form; ob sie zu den Regeln passt, prüft der Use Case. */
export function parseCharacterInput(value: unknown): CharacterInput | null {
  const parsed = characterInputSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}
