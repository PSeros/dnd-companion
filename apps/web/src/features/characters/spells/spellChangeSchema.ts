import type { SpellChange } from '@dnd/application';
import { z } from 'zod';

const MAX_ID_LENGTH = 160;
const MAX_CLASS_NAME_LENGTH = 80;

const key = {
  spellId: z.string().min(1).max(MAX_ID_LENGTH),
  className: z.string().min(1).max(MAX_CLASS_NAME_LENGTH),
};

const changeSchema = z.discriminatedUnion('kind', [
  z.strictObject({ kind: z.literal('learn'), ...key }),
  z.strictObject({ kind: z.literal('forget'), ...key }),
  z.strictObject({ kind: z.literal('setPrepared'), ...key, prepared: z.boolean() }),
  z.strictObject({ kind: z.literal('setAlwaysPrepared'), ...key, alwaysPrepared: z.boolean() }),
]);

export function parseSpellChange(input: unknown): SpellChange | null {
  const parsed = changeSchema.safeParse(input);
  return parsed.success ? parsed.data : null;
}
