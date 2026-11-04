'use server';

import { DIE_SIDES } from '@dnd/application';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';

const sidesSchema = z.union(DIE_SIDES.map((sides) => z.literal(sides)));

/** Füllt ein Würfelfeld; null bei einem unbekannten Würfel. */
export async function rollDieAction(sides: number): Promise<number | null> {
  await requireUser();
  const parsed = sidesSchema.safeParse(sides);
  return parsed.success ? serverContainer().useCases.diceRoller.execute({ sides: parsed.data }) : null;
}
