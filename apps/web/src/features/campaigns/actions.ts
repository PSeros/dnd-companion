'use server';

import { ASSIGNABLE_ROLES, asCampaignId, asInviteToken, asUserId, EDITIONS } from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../shared/attemptAction';
import { type FormState, IDLE_FORM_STATE } from '../shared/formState';

const createCampaignSchema = z.object({
  name: z.string().trim().min(1).max(80),
  description: z.string().max(2000),
  edition: z.enum(EDITIONS),
});

const memberTargetSchema = z.object({ campaignId: z.uuid(), memberId: z.string().min(1) });
const inviteTargetSchema = z.object({ campaignId: z.uuid(), token: z.string().min(1) });

const createInviteSchema = z.object({
  role: z.enum(ASSIGNABLE_ROLES),
  validity: z.enum(['1', '7', '30', 'never']),
  maxUses: z.enum(['1', '5', 'unlimited']),
});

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

export async function changeMemberRoleAction(
  target: { readonly campaignId: string; readonly memberId: string },
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const parsedTarget = memberTargetSchema.safeParse(target);
  const role = z.enum(ASSIGNABLE_ROLES).safeParse(formData.get('role'));
  if (!parsedTarget.success || !role.success) {
    return invalidInputState();
  }
  const { campaignId, memberId } = parsedTarget.data;
  const outcome = await attemptAction(() =>
    serverContainer().useCases.changeMemberRole.execute({
      actorId: user.id,
      campaignId: asCampaignId(campaignId),
      memberId: asUserId(memberId),
      role: role.data,
    }),
  );
  return settle(outcome, campaignId);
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
  const parsed = createInviteSchema.safeParse(Object.fromEntries(formData));
  if (!parsedCampaignId.success || !parsed.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createInvite.execute({
      actorId: user.id,
      campaignId: asCampaignId(parsedCampaignId.data),
      role: parsed.data.role,
      validForDays: parsed.data.validity === 'never' ? null : Number(parsed.data.validity),
      maxUses: parsed.data.maxUses === 'unlimited' ? null : Number(parsed.data.maxUses),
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
