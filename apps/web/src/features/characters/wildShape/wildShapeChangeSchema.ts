import type { WildShapeChange } from '@dnd/application';
import { z } from 'zod';

const formId = z.string().min(1).max(160);

/** Was der Client schicken darf; ob die Gestalt erlaubt ist, prüft der Use Case. */
const changeSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('addForm'), formId }),
  z.strictObject({ kind: z.literal('removeForm'), formId }),
  z.strictObject({ kind: z.literal('transform'), formId }),
  z.strictObject({ kind: z.literal('revert') }),
]);

export function parseWildShapeChange(input: unknown): WildShapeChange | null {
  const parsed = changeSchema.safeParse(input);
  return parsed.success ? parsed.data : null;
}
