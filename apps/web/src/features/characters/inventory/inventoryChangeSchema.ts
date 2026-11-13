import type { InventoryChange } from '@dnd/application';
import { asInventoryEntryId, COINS } from '@dnd/domain';
import { z } from 'zod';
import { copyChoiceSchema } from '../../items/copyChoiceSchema';
import { customItemSchema } from '../../items/customItemSchema';

const MAX_ID_LENGTH = 160;
const MAX_QUANTITY = 10_000;
const MAX_DELTA = 1000;
const MAX_COINS = 1_000_000;

const itemId = z.string().min(1).max(MAX_ID_LENGTH);
const entryId = z.uuid().transform(asInventoryEntryId);
const containerId = entryId.nullable();
const quantity = z.int().min(1).max(MAX_QUANTITY);
const delta = z.int().min(-MAX_DELTA).max(MAX_DELTA);
const amount = z.strictObject({ coin: z.enum(COINS), amount: z.int().min(1).max(MAX_COINS) });

/** Was der Client schicken darf; Länge und Inhalt eigener Gegenstände prüft die Domain. */
const changeSchema = z.discriminatedUnion('kind', [
  z.strictObject({
    kind: z.literal('addItem'),
    itemId,
    quantity,
    containerId,
    baseItemId: itemId.nullable(),
    copy: copyChoiceSchema.optional(),
  }),
  z.strictObject({
    kind: z.literal('addCustomItem'),
    quantity,
    containerId,
    item: customItemSchema,
  }),
  z.strictObject({ kind: z.literal('updateCustomItem'), entryId, item: customItemSchema }),
  z.strictObject({ kind: z.literal('markSeen'), entryId }),
  z.strictObject({ kind: z.literal('changeQuantity'), entryId, delta }),
  z.strictObject({ kind: z.literal('move'), entryId, containerId }),
  z.strictObject({ kind: z.literal('remove'), entryId }),
  z.strictObject({ kind: z.literal('setAttunement'), entryId, attuned: z.boolean() }),
  z.strictObject({ kind: z.literal('setEquipped'), entryId, equipped: z.boolean() }),
  z.strictObject({ kind: z.literal('setFavorite'), entryId, favorite: z.boolean() }),
  z.strictObject({ kind: z.literal('useCharges'), entryId, delta }),
  z.strictObject({ kind: z.literal('addCoins'), amount }),
  z.strictObject({ kind: z.literal('payCoins'), amount }),
  z.strictObject({ kind: z.literal('payCoinsWithChange'), amount }),
]);

export function parseInventoryChange(input: unknown): InventoryChange | null {
  const parsed = changeSchema.safeParse(input);
  return parsed.success ? parsed.data : null;
}
