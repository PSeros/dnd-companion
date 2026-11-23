'use server';

import {
  asCampaignId,
  asInviteToken,
  asUserId,
  EDITIONS,
  ENCUMBRANCE_RULES,
  HIT_POINT_VISIBILITIES,
  WILD_SHAPE_CREATURES,
} from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../shared/attemptAction';
import { type FormState, IDLE_FORM_STATE } from '../shared/formState';
import { parseInviteLimits } from '../shared/invites/inviteLimits';
import { parseCampaignId } from './items/campaignItemParams';

const createCampaignSchema = z.object({
  name: z.string().trim().min(1).max(80),
  description: z.string().max(2000),
  edition: z.enum(EDITIONS),
});

const memberTargetSchema = z.object({ campaignId: z.uuid(), memberId: z.string().min(1) });
const inviteTargetSchema = z.object({ campaignId: z.uuid(), token: z.string().min(1) });

export async function createCampaignAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = createCampaignSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createCampaign.execute({ actorId: user.id, ...parsed.data }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  redirect(`/campaigns/${outcome.value.campaignId}`);
}

export async function removeMemberAction(
  target: { readonly campaignId: string; readonly memberId: string },
  _previous: FormState,
): Promise<FormState> {
  const user = await requireUser();
  const parsedTarget = memberTargetSchema.safeParse(target);
  if (!parsedTarget.success) {
    return invalidInputState();
  }
  const { campaignId, memberId } = parsedTarget.data;
  const outcome = await attemptAction(() =>
    serverContainer().useCases.removeMember.execute({
      actorId: user.id,
      campaignId: asCampaignId(campaignId),
      memberId: asUserId(memberId),
    }),
  );
  if (outcome.ok && memberId === user.id) {
    redirect('/campaigns');
  }
  return settle(outcome, campaignId);
}

export async function createInviteAction(
  campaignId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const parsedCampaignId = z.uuid().safeParse(campaignId);
  const limits = parseInviteLimits(formData);
  if (!parsedCampaignId.success || limits === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createInvite.execute({
      actorId: user.id,
      campaignId: asCampaignId(parsedCampaignId.data),
      ...limits,
    }),
  );
  return settle(outcome, parsedCampaignId.data);
}

export async function revokeInviteAction(
  target: { readonly campaignId: string; readonly token: string },
  _previous: FormState,
): Promise<FormState> {
  const user = await requireUser();
  const parsedTarget = inviteTargetSchema.safeParse(target);
  if (!parsedTarget.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.revokeInvite.execute({
      actorId: user.id,
      token: asInviteToken(parsedTarget.data.token),
    }),
  );
  return settle(outcome, parsedTarget.data.campaignId);
}

export async function acceptInviteAction(token: string, _previous: FormState): Promise<FormState> {
  const user = await requireUser();
  const outcome = await attemptAction(() =>
    serverContainer().useCases.acceptInvite.execute({ actorId: user.id, token: asInviteToken(token) }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  redirect(`/campaigns/${outcome.value.campaignId}`);
}

function settle(outcome: ActionOutcome<unknown>, campaignId: string): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/campaigns/${campaignId}`, 'layout');
  return IDLE_FORM_STATE;
}

/** Optionale Regeln des Abenteuers; ob der Akteur sie ändern darf, prüft der Use Case. */
export async function updateCampaignRulesAction(
  campaignId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const id = z.uuid().safeParse(campaignId);
  const encumbrance = z.enum(ENCUMBRANCE_RULES).safeParse(formData.get('encumbrance'));
  const wildShapeCreatures = z.enum(WILD_SHAPE_CREATURES).safeParse(formData.get('wildShapeCreatures'));
  const hitPointVisibility = z.enum(HIT_POINT_VISIBILITIES).safeParse(formData.get('hitPointVisibility'));
  if (!id.success || !encumbrance.success || !wildShapeCreatures.success || !hitPointVisibility.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateCampaignRules.execute({
      actorId: user.id,
      campaignId: asCampaignId(id.data),
      rules: {
        encumbrance: encumbrance.data,
        wildShapeCreatures: wildShapeCreatures.data,
        hitPointVisibility: hitPointVisibility.data,
      },
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/campaigns/${id.data}/rules`);
  return { status: 'success', message: (await getTranslations('campaignRules'))('saved') };
}

const campaignDetailsSchema = createCampaignSchema.pick({ name: true, description: true });

/** Name und Beschreibung; ob der Akteur sie ändern darf, prüft der Use Case. */
export async function updateCampaignDetailsAction(
  campaignId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const id = z.uuid().safeParse(campaignId);
  const parsed = campaignDetailsSchema.safeParse(Object.fromEntries(formData));
  if (!id.success || !parsed.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateCampaignDetails.execute({
      actorId: user.id,
      campaignId: asCampaignId(id.data),
      ...parsed.data,
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/campaigns/${id.data}`, 'layout');
  return { status: 'success', message: (await getTranslations('campaigns.overview'))('saved') };
}

/** Höchstens 24 Stunden in Runden: Länger hält keine Wirkung mit Runden. */
const passTimeSchema = z.strictObject({ rounds: z.int().min(1).max(14_400) });

export async function passTimeAction(rawCampaignId: string, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId);
  const parsed = passTimeSchema.safeParse(input);
  if (campaignId === null || !parsed.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.passTime.execute({ actorId: user.id, campaignId, rounds: parsed.data.rounds }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(`/campaigns/${campaignId}/heroes`);
  const t = await getTranslations('campaigns.heroes');
  return { status: 'success', message: t('timePassed') };
}
