import type { LevelUpCharacterInput } from '@dnd/application';
import { MAX_CHARACTER_LEVEL } from '@dnd/domain';
import { z } from 'zod';
import {
  compendiumIdSchema,
  featureSelectionsSchema,
  hitPointRollSchema,
  levelFeatSchema,
  nameSchema,
  skillsSchema,
} from '../characterInputSchema';

/** Mehr Zauber kommen mit einer Stufe nicht dazu (Zauberbuch auf Stufe 1: sechs, dazu Zaubertricks). */
const MAX_SPELLS_PER_LEVEL = 12;

const levelUpSchema = z.strictObject({
  target: z.discriminatedUnion('kind', [
    z.strictObject({ kind: z.literal('existing'), index: z.int().min(0).max(MAX_CHARACTER_LEVEL) }),
    z.strictObject({ kind: z.literal('new'), id: compendiumIdSchema, name: nameSchema }),
  ]),
  hitPointRoll: hitPointRollSchema,
  subclass: nameSchema.nullable(),
  feat: levelFeatSchema.nullable(),
  skills: skillsSchema,
  featureChoices: featureSelectionsSchema,
});

const levelUpInputSchema = z.strictObject({
  levelUp: levelUpSchema,
  spells: z.strictObject({
    learn: z.array(compendiumIdSchema).max(MAX_SPELLS_PER_LEVEL),
    forget: z.array(compendiumIdSchema).max(MAX_SPELLS_PER_LEVEL),
  }),
});

export type LevelUpFormInput = Pick<LevelUpCharacterInput, 'levelUp' | 'spells'>;

/** Prüft die Form der Eingabe; ob sie zu den Regeln passt, prüft der Use Case. */
export function parseLevelUpInput(value: unknown): LevelUpFormInput | null {
  const parsed = levelUpInputSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}
