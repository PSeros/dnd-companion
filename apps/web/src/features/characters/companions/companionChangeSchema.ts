import type { CompanionChange } from '@dnd/application';
import { MAX_CALLED_AT_ONCE } from '@dnd/domain';
import { z } from 'zod';

const MAX_ID_LENGTH = 160;
const MAX_AMOUNT = 1000;

const id = z.string().min(1).max(MAX_ID_LENGTH);
const amount = z.int().min(1).max(MAX_AMOUNT);

/** Was der Client schicken darf; ob Kreatur und Gefährte zum Charakter passen, prüft der Use Case. */
const changeSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('favorite'), creatureId: id }),
  z.strictObject({ kind: z.literal('unfavorite'), creatureId: id }),
  z.strictObject({ kind: z.literal('dismiss'), creatureId: id }),
  z.strictObject({
    kind: z.literal('call'),
    creatureId: id,
    count: z.int().min(1).max(MAX_CALLED_AT_ONCE),
    bonded: z.boolean(),
  }),
  z.strictObject({ kind: z.literal('damage'), companionId: id, amount }),
  z.strictObject({ kind: z.literal('heal'), companionId: id, amount }),
  z.strictObject({ kind: z.literal('temporaryHitPoints'), companionId: id, amount }),
  z.strictObject({ kind: z.literal('endEffect'), companionId: id, effectId: id }),
]);

export function parseCompanionChange(input: unknown): CompanionChange | null {
  const parsed = changeSchema.safeParse(input);
  return parsed.success ? parsed.data : null;
}
