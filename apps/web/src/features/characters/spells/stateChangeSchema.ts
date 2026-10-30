import type { StateChange } from '@dnd/application';
import { z } from 'zod';

const MAX_ID_LENGTH = 160;
const MAX_AMOUNT = 1000;

const poolId = z.string().min(1).max(MAX_ID_LENGTH);
const amount = z.int().min(1).max(MAX_AMOUNT);

/** Was der Client schicken darf; ob Pool und Zauber zum Charakter gehören, prüft der Use Case. */
const changeSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('spendResource'), poolId, amount }),
  z.strictObject({ kind: z.literal('regainResource'), poolId, amount }),
  z.strictObject({
    kind: z.literal('castSpell'),
    spellId: z.string().min(1).max(MAX_ID_LENGTH),
    poolId: poolId.nullable(),
  }),
  z.strictObject({ kind: z.literal('endConcentration') }),
]);

export function parseStateChange(input: unknown): StateChange | null {
  const parsed = changeSchema.safeParse(input);
  return parsed.success ? parsed.data : null;
}
