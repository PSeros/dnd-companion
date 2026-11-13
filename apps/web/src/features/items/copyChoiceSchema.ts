import type { CopyChoice } from '@dnd/application';
import { MAX_SPELL_LEVEL } from '@dnd/domain';
import { z } from 'zod';

const MAX_ID_LENGTH = 160;
const MAX_VARIANT_LENGTH = 80;
const MAX_CHARGES = 1000;

/** Was beim Hinzufügen je Exemplar gewählt wird; ob Sorte und Zauber zum Gegenstand passen, prüft der Use Case. */
export const copyChoiceSchema: z.ZodType<CopyChoice> = z.strictObject({
  variant: z.string().min(1).max(MAX_VARIANT_LENGTH).optional(),
  scroll: z
    .strictObject({ spellId: z.string().min(1).max(MAX_ID_LENGTH), level: z.int().min(0).max(MAX_SPELL_LEVEL) })
    .optional(),
  rolledCharges: z.int().min(0).max(MAX_CHARGES).optional(),
});
