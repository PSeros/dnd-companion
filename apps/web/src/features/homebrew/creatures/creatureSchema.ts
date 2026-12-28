import {
  CREATURE_BINDING_KINDS,
  CREATURE_SIZES,
  CREATURE_TYPES,
  DAMAGE_TYPES,
  type HomebrewCreature,
  ITEM_VISIBILITIES,
  type Skill,
  SKILLS,
} from '@dnd/domain';
import { z } from 'zod';

const MAX_TRAITS = 40;

const name = z.string().max(80);
const shortText = z.string().max(400);
const longText = z.string().max(20_000);
const note = shortText.nullable();
const bonus = z.int().min(-50).max(100);
const speed = z.number().min(0).max(200);

const abilities = z.strictObject({
  strength: bonus,
  dexterity: bonus,
  constitution: bonus,
  intelligence: bonus,
  wisdom: bonus,
  charisma: bonus,
});

const attack = z.strictObject({
  kind: z.enum(['melee', 'ranged', 'meleeOrRanged']),
  attackBonus: bonus,
  reach: z.string().max(80),
  damage: z
    .array(
      z.strictObject({
        average: z.int().min(0).max(10_000),
        dice: z.string().max(40).nullable(),
        type: z.enum(DAMAGE_TYPES),
      }),
    )
    .max(10),
});

const traits = z.array(z.strictObject({ name, description: longText, attack: attack.nullable() })).max(MAX_TRAITS);

const monster = z.strictObject({
  name,
  typeText: shortText,
  sizes: z.array(z.enum(CREATURE_SIZES)).min(1).max(CREATURE_SIZES.length),
  type: z.enum(CREATURE_TYPES),
  tags: z.array(name).max(20),
  swarmOf: z.enum(CREATURE_SIZES).nullable(),
  alignment: shortText,
  armorClass: z.int(),
  armorClassNote: note,
  hitPoints: z.int(),
  hitDice: z.string().max(40),
  speeds: z.strictObject({
    walk: speed,
    burrow: speed.optional(),
    climb: speed.optional(),
    fly: speed.optional(),
    swim: speed.optional(),
  }),
  hover: z.boolean(),
  speedText: shortText,
  abilities,
  savingThrows: abilities,
  skills: z.array(z.strictObject({ skill: z.enum(SKILLS as [Skill, ...Skill[]]), bonus })).max(SKILLS.length),
  initiative: bonus,
  vulnerabilities: note,
  resistances: note,
  immunities: note,
  conditionImmunities: note,
  senses: note,
  passivePerception: bonus,
  languages: note,
  gear: note,
  challengeRating: z.number(),
  experience: z.int().min(0),
  lairExperience: z.int().min(0).nullable(),
  proficiencyBonus: bonus,
  traits,
  actions: traits,
  bonusActions: traits,
  reactions: traits,
  legendaryActionsIntro: longText.nullable(),
  legendaryActions: traits,
  description: longText,
});

/** Form und Grenzen der Eingabe; die Regeln prüft danach die Domain. */
export const homebrewCreatureSchema: z.ZodType<HomebrewCreature> = z.strictObject({
  monster,
  visibility: z.enum(ITEM_VISIBILITIES),
  bindings: z.array(z.strictObject({ kind: z.enum(CREATURE_BINDING_KINDS), name })).max(20),
});
