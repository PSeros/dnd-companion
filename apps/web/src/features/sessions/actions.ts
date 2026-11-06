'use server';

import { asCharacterId, asUserId, MAX_WIKI_BODY_LENGTH, VISIBILITIES } from '@dnd/domain';
import type { Route } from 'next';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { attemptAction, invalidInputState } from '../shared/attemptAction';
import type { FormState } from '../shared/formState';
import { attemptSave, type SaveOutcome } from '../shared/saveOutcome';
import { parseCampaignId } from '../wiki/wikiParams';
import { editPlaySessionHref, parseContributionId, parsePlaySessionId, playSessionsHref } from './sessionParams';

const MAX_TEXT = MAX_WIKI_BODY_LENGTH * 2;

const contentSchema = z.strictObject({
  title: z.string().max(400),
  playedOn: z.string().max(10),
  inGameDay: z.string().max(80),
  heroIds: z.array(z.uuid()).max(100),
  recap: z.string().max(MAX_TEXT),
  report: z.string().max(MAX_TEXT),
});

const contributionSchema = z.strictObject({
  body: z.string().max(MAX_TEXT),
  visibility: z.enum(VISIBILITIES),
  sharedWith: z.array(z.string().min(1)).max(100),
});

interface SessionTarget {
  readonly campaignId: string;
  readonly sessionId: string;
}

export async function createPlaySessionAction(rawCampaignId: string): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId);
  if (campaignId === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createPlaySession.execute({ actorId: user.id, campaignId }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(playSessionsHref(rawCampaignId), 'layout');
  redirect(editPlaySessionHref(rawCampaignId, outcome.value.id) as Route);
}

export async function savePlaySessionAction(
  target: SessionTarget,
  input: { readonly content: unknown; readonly version: number },
): Promise<SaveOutcome> {
  return saveContent(target, input.content, async () => input.version);
}

/** Nach einem Konflikt: Die eigene Fassung ersetzt den neuesten Stand, Geheimblöcke bleiben trotzdem erhalten. */
export async function overwritePlaySessionAction(target: SessionTarget, rawContent: unknown): Promise<SaveOutcome> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parsePlaySessionId(target.sessionId);
  if (campaignId === null || id === null) {
    return { status: 'error', message: '' };
  }
  return saveContent(target, rawContent, async () => {
    const { version } = await serverContainer().useCases.getPlaySession.execute({ actorId: user.id, campaignId, id });
    return version;
  });
}

export async function deletePlaySessionAction(target: SessionTarget): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parsePlaySessionId(target.sessionId);
  if (campaignId === null || id === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.deletePlaySession.execute({ actorId: user.id, campaignId, id }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(playSessionsHref(target.campaignId), 'layout');
  redirect(playSessionsHref(target.campaignId) as Route);
}

export async function addContributionAction(target: SessionTarget, input: unknown): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const sessionId = parsePlaySessionId(target.sessionId);
  const parsed = contributionSchema.safeParse(input);
  if (campaignId === null || sessionId === null || !parsed.success) {
    return invalidInputState();
  }
  const { body, ...audience } = parsed.data;
  const outcome = await attemptAction(() =>
    serverContainer().useCases.addSessionContribution.execute({
      actorId: user.id,
      campaignId,
      sessionId,
      body,
      audience: { visibility: audience.visibility, sharedWith: audience.sharedWith.map(asUserId) },
    }),
  );
  return settle(target, outcome);
}

export async function updateContributionAction(
  target: SessionTarget & { readonly contributionId: string; readonly version: number },
  input: unknown,
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseContributionId(target.contributionId);
  const parsed = contributionSchema.safeParse(input);
  if (campaignId === null || id === null || !parsed.success) {
    return invalidInputState();
  }
  const { body, ...audience } = parsed.data;
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateSessionContribution.execute({
      actorId: user.id,
      campaignId,
      id,
      body,
      version: target.version,
      audience: { visibility: audience.visibility, sharedWith: audience.sharedWith.map(asUserId) },
    }),
  );
  return settle(target, outcome);
}

export async function deleteContributionAction(
  target: SessionTarget & { readonly contributionId: string },
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseContributionId(target.contributionId);
  if (campaignId === null || id === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.deleteSessionContribution.execute({ actorId: user.id, campaignId, id }),
  );
  return settle(target, outcome);
}

async function saveContent(
  target: SessionTarget,
  rawContent: unknown,
  currentVersion: () => Promise<number>,
): Promise<SaveOutcome> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parsePlaySessionId(target.sessionId);
  const parsed = contentSchema.safeParse(rawContent);
  if (campaignId === null || id === null || !parsed.success) {
    const state = await invalidInputState();
    return { status: 'error', message: state.status === 'error' ? state.message : '' };
  }
  const content = { ...parsed.data, heroIds: parsed.data.heroIds.map(asCharacterId) };
  return attemptSave(async () => {
    const version = await currentVersion();
    await serverContainer().useCases.updatePlaySession.execute({ actorId: user.id, campaignId, id, content, version });
    revalidatePath(playSessionsHref(target.campaignId), 'layout');
  });
}

function settle(
  target: SessionTarget,
  outcome: { readonly ok: true; readonly value: unknown } | { readonly ok: false; readonly state: FormState },
): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(playSessionsHref(target.campaignId), 'layout');
  return { status: 'success', message: '' };
}
