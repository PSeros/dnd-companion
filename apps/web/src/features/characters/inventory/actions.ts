'use server';

import { type CharacterId, type CoinAmount, NotEnoughCoinsError } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { getTranslations } from 'next-intl/server';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../../shared/attemptAction';
import type { FormState } from '../../shared/formState';
import { parseCoinBooking } from './coinInput';
import { parseInventoryChange } from './inventoryChangeSchema';
import { parseCharacterId } from '../characterIdParam';

/** Fehlt es an einer Münzart, bietet das Formular an, größere Münzen zu wechseln. */
export type CoinFormState = FormState | { readonly status: 'needsChange'; readonly amount: CoinAmount };

/** Jede Änderung am Inventar ist ein Delta-Kommando; der Bogen lädt danach neu. */
export async function changeInventoryAction(characterId: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const id = parseCharacterId(characterId);
  const change = parseInventoryChange(input);
  if (id === null || change === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.changeInventory.execute({ actorId: user.id, characterId: id, change }),
  );
  return afterChange(id, outcome);
}

/** „−12 GM“ zahlt, „30 SM“ nimmt ein; „Wechseln und zahlen“ schickt den Betrag als `exchange` zurück. */
export async function bookCoinsAction(
  characterId: string,
  _previous: CoinFormState,
  formData: FormData,
): Promise<CoinFormState> {
  const exchange = exchangeFrom(formData);
  if (exchange !== null) {
    return changeInventoryAction(characterId, { kind: 'payCoinsWithChange', amount: exchange });
  }
  const booking = parseCoinBooking(String(formData.get('booking') ?? ''));
  if (booking === null) {
    return { status: 'error', message: (await getTranslations('characters.inventory'))('coinFormat') };
  }
  return booking.direction === 'add'
    ? changeInventoryAction(characterId, { kind: 'addCoins', amount: booking.amount })
    : payOrAskForChange(characterId, booking.amount);
}

/** Reicht die Münzart nicht, fragt das Formular nach dem Wechseln, statt gleich einen Fehler zu zeigen. */
async function payOrAskForChange(characterId: string, amount: CoinAmount): Promise<CoinFormState> {
  const user = await requireUser();
  const id = parseCharacterId(characterId);
  if (id === null) {
    return invalidInputState();
  }
  const change = { kind: 'payCoins', amount } as const;
  const outcome = await attemptAction(() => payUnlessShort({ actorId: user.id, characterId: id, change }));
  if (outcome.ok && outcome.value === 'short') {
    return { status: 'needsChange', amount };
  }
  return afterChange(id, outcome.ok ? { ok: true, value: undefined } : outcome);
}

async function payUnlessShort(
  input: Parameters<ReturnType<typeof serverContainer>['useCases']['changeInventory']['execute']>[0],
): Promise<'paid' | 'short'> {
  try {
    await serverContainer().useCases.changeInventory.execute(input);
    return 'paid';
  } catch (error) {
    if (error instanceof NotEnoughCoinsError) {
      return 'short';
    }
    throw error;
  }
}

function afterChange(id: CharacterId, outcome: ActionOutcome<void>): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/characters/${id}`);
  return { status: 'idle' };
}

const exchangeSchema = z.strictObject({
  coin: z.enum(['cp', 'sp', 'ep', 'gp', 'pp']),
  amount: z.coerce.number().int().positive(),
});

function exchangeFrom(formData: FormData): CoinAmount | null {
  const coin = formData.get('exchangeCoin');
  if (coin === null) {
    return null;
  }
  const parsed = exchangeSchema.safeParse({ coin, amount: formData.get('exchangeAmount') });
  return parsed.success ? parsed.data : null;
}
