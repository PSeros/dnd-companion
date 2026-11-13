'use server';

import { COINS, ITEM_VISIBILITIES } from '@dnd/domain';
import type { Route } from 'next';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { parseCharacterId } from '../../characters/characterIdParam';
import { copyChoiceSchema } from '../../items/copyChoiceSchema';
import { customItemSchema } from '../../items/customItemSchema';
import { attemptAction, invalidInputState } from '../../shared/attemptAction';
import type { FormState } from '../../shared/formState';
import { campaignItemHref, campaignItemsHref, parseCampaignId, parseCampaignItemId } from './campaignItemParams';

const saveSchema = z.strictObject({ item: customItemSchema, visibility: z.enum(ITEM_VISIBILITIES) });

/** Neu (`itemId` null) oder geändert; danach zur Karte des Gegenstands */
export async function saveCampaignItemAction(
  rawCampaignId: string,
  rawItemId: string | null,
  input: unknown,
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId);
  const itemId = rawItemId === null ? null : parseCampaignItemId(rawItemId);
  const parsed = saveSchema.safeParse(input);
  if (campaignId === null || (rawItemId !== null && itemId === null) || !parsed.success) {
    return invalidInputState();
  }
  const { useCases } = serverContainer();
  const request = { actorId: user.id, campaignId, ...parsed.data };
  const outcome = await attemptAction(async () =>
    itemId === null
      ? (await useCases.createCampaignItem.execute(request)).id
      : (await useCases.updateCampaignItem.execute({ ...request, id: itemId }), itemId),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(campaignItemsHref(campaignId));
  redirect(campaignItemHref(campaignId, outcome.value) as Route);
}

export async function deleteCampaignItemAction(rawCampaignId: string, rawItemId: string): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId);
  const id = parseCampaignItemId(rawItemId);
  if (campaignId === null || id === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.deleteCampaignItem.execute({ actorId: user.id, campaignId, id }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(campaignItemsHref(campaignId));
  redirect(campaignItemsHref(campaignId) as Route);
}

const giveSchema = z.strictObject({
  characterId: z.string(),
  itemId: z.string().min(1).max(160),
  itemName: z.string().max(200),
  heroName: z.string().max(200),
  baseItemId: z.string().min(1).max(160).nullable(),
  copy: copyChoiceSchema.optional(),
  quantity: z.int().min(1).max(1000),
  price: z.strictObject({ coin: z.enum(COINS), amount: z.int().min(0).max(1_000_000) }).nullable(),
});

/** Direkt ins Inventar des Charakters, mit der Marke „Neu“; auf Wunsch gegen Bezahlung */
export async function giveItemAction(rawCampaignId: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId);
  const parsed = giveSchema.safeParse(input);
  const characterId = parsed.success ? parseCharacterId(parsed.data.characterId) : null;
  if (campaignId === null || !parsed.success || characterId === null) {
    return invalidInputState();
  }
  const { itemName, heroName, ...gift } = parsed.data;
  const outcome = await attemptAction(() =>
    serverContainer().useCases.giveItem.execute({ actorId: user.id, campaignId, ...gift, characterId }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/characters/${characterId}`);
  const t = await getTranslations('campaigns.items');
  return { status: 'success', message: t('given', { name: itemName, hero: heroName }) };
}
