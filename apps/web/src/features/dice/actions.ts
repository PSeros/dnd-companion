'use server';

import { DIE_SIDES } from '@dnd/application';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

const MAX_DICE = 9;
const rollSchema = z.strictObject({
  sides: z.union(DIE_SIDES.map((sides) => z.literal(sides))),
  count: z.int().min(1).max(MAX_DICE),
});

/** Füllt ein Würfelfeld mit der Summe, etwa 2W8; null bei unpassenden Würfeln. */
export async function rollDieAction(sides: number, count = 1): Promise<number | null> {
  await requireUser();
  const parsed = rollSchema.safeParse({ sides, count });
  return parsed.success ? serverContainer().useCases.diceRoller.execute(parsed.data) : null;
}
