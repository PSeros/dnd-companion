'use server';

import {
  asUserId,
  asWikiPageId,
  asWikiTemplateId,
  MAX_WIKI_BODY_LENGTH,
  MAX_WIKI_TITLE_LENGTH,
  VISIBILITIES,
  type AudienceChoice,
  type WikiPageContent,
} from '@dnd/domain';
import type { Route } from 'next';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { type ActionOutcome, attemptAction, invalidInputState } from '../shared/attemptAction';
import type { FormState } from '../shared/formState';
import { attemptSave, type SaveOutcome } from '../shared/saveOutcome';
import {
  editWikiPageHref,
  parseCampaignId,
  parseWikiPageId,
  parseWikiTemplateId,
  wikiHref,
  wikiPageHref,
  wikiTemplateHref,
  wikiTemplatesHref,
} from './wikiParams';

const propertiesSchema = z.array(z.object({ key: z.string(), value: z.string() })).max(200);

const contentSchema = z.strictObject({
  title: z.string().max(MAX_WIKI_TITLE_LENGTH * 2),
  type: z.string().max(MAX_WIKI_TITLE_LENGTH * 2),
  parentId: z.uuid().nullable(),
  templateId: z.uuid().nullable(),
  properties: propertiesSchema,
  body: z.string().max(MAX_WIKI_BODY_LENGTH * 2),
});

const templateSchema = z.strictObject({
  name: z.string().max(MAX_WIKI_TITLE_LENGTH * 2),
  pageType: z.string().max(MAX_WIKI_TITLE_LENGTH * 2),
  properties: propertiesSchema,
  body: z.string().max(MAX_WIKI_BODY_LENGTH * 2),
});

const renamesSchema = z.array(z.object({ from: z.string(), to: z.string() })).max(200);

const audienceSchema = z.strictObject({
  visibility: z.enum(VISIBILITIES),
  sharedWith: z.array(z.string().min(1)).max(100),
});

const newPageSchema = z.object({
  title: z.string(),
  templateId: z.string(),
  visibility: z.enum(['party', 'private']),
});

export async function createWikiPageAction(
  rawCampaignId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId);
  const parsed = newPageSchema.safeParse(Object.fromEntries(formData));
  if (campaignId === null || !parsed.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createWikiPageFromTemplate.execute({
      actorId: user.id,
      campaignId,
      title: parsed.data.title,
      templateId: parseWikiTemplateId(parsed.data.templateId),
      audience: { visibility: parsed.data.visibility, sharedWith: [] },
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(wikiHref(rawCampaignId), 'layout');
  redirect(editWikiPageHref(rawCampaignId, outcome.value.id) as Route);
}

export async function setWikiPageImageAction(
  target: { readonly campaignId: string; readonly pageId: string },
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseWikiPageId(target.pageId);
  const file = formData.get('image');
  if (campaignId === null || id === null || !(file instanceof File)) {
    return invalidInputState();
  }
  const image = { bytes: new Uint8Array(await file.arrayBuffer()), contentType: file.type };
  const outcome = await attemptAction(() =>
    serverContainer().useCases.setWikiPageImage.execute({ actorId: user.id, campaignId, id, image }),
  );
  return settleImageChange(target, outcome);
}

export async function removeWikiPageImageAction(
  target: { readonly campaignId: string; readonly pageId: string },
  _previous: FormState,
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseWikiPageId(target.pageId);
  if (campaignId === null || id === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.removeWikiPageImage.execute({ actorId: user.id, campaignId, id }),
  );
  return settleImageChange(target, outcome);
}

export async function saveWikiPageAction(
  target: { readonly campaignId: string; readonly pageId: string },
  input: { readonly content: unknown; readonly version: number },
): Promise<SaveOutcome> {
  return saveContent(target, input.content, async () => input.version);
}

/** Nach einem Konflikt: Die eigene Fassung ersetzt den neuesten Stand, Geheimblöcke bleiben trotzdem erhalten. */
export async function overwriteWikiPageAction(
  target: { readonly campaignId: string; readonly pageId: string },
  rawContent: unknown,
): Promise<SaveOutcome> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseWikiPageId(target.pageId);
  if (campaignId === null || id === null) {
    return invalidOutcome();
  }
  return saveContent(target, rawContent, async () => {
    const { version } = await serverContainer().useCases.getWikiPage.execute({ actorId: user.id, campaignId, id });
    return version;
  });
}

export async function changeWikiPageAudienceAction(
  target: { readonly campaignId: string; readonly pageId: string },
  input: unknown,
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseWikiPageId(target.pageId);
  const parsed = audienceSchema.safeParse(input);
  if (campaignId === null || id === null || !parsed.success) {
    return invalidInputState();
  }
  const audience: AudienceChoice = {
    visibility: parsed.data.visibility,
    sharedWith: parsed.data.sharedWith.map(asUserId),
  };
  const outcome = await attemptAction(() =>
    serverContainer().useCases.changeWikiPageAudience.execute({ actorId: user.id, campaignId, id, audience }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(wikiHref(target.campaignId), 'layout');
  return { status: 'success', message: '' };
}

export async function deleteWikiPageAction(target: {
  readonly campaignId: string;
  readonly pageId: string;
}): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseWikiPageId(target.pageId);
  if (campaignId === null || id === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.deleteWikiPage.execute({ actorId: user.id, campaignId, id }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(wikiHref(target.campaignId), 'layout');
  redirect(wikiHref(target.campaignId) as Route);
}

export async function createWikiTemplateAction(rawCampaignId: string, name: string): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId);
  if (campaignId === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.createWikiTemplate.execute({
      actorId: user.id,
      campaignId,
      content: { name, pageType: name, properties: [], body: '' },
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  redirect(wikiTemplateHref(rawCampaignId, outcome.value.id) as Route);
}

export async function saveWikiTemplateAction(
  target: { readonly campaignId: string; readonly templateId: string },
  input: { readonly content: unknown; readonly version: number; readonly renames: unknown },
): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseWikiTemplateId(target.templateId);
  const parsed = templateSchema.safeParse(input.content);
  const renames = renamesSchema.safeParse(input.renames);
  if (campaignId === null || id === null || !parsed.success || !renames.success) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.updateWikiTemplate.execute({
      actorId: user.id,
      campaignId,
      id,
      version: input.version,
      content: parsed.data,
      renames: renames.data,
    }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(wikiHref(target.campaignId), 'layout');
  return { status: 'success', message: '' };
}

export async function deleteWikiTemplateAction(target: {
  readonly campaignId: string;
  readonly templateId: string;
}): Promise<FormState> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseWikiTemplateId(target.templateId);
  if (campaignId === null || id === null) {
    return invalidInputState();
  }
  const outcome = await attemptAction(() =>
    serverContainer().useCases.deleteWikiTemplate.execute({ actorId: user.id, campaignId, id }),
  );
  if (!outcome.ok) {
    return outcome.state;
  }
  redirect(wikiTemplatesHref(target.campaignId) as Route);
}

async function saveContent(
  target: { readonly campaignId: string; readonly pageId: string },
  rawContent: unknown,
  currentVersion: () => Promise<number>,
): Promise<SaveOutcome> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseWikiPageId(target.pageId);
  const content = parseContent(rawContent);
  if (campaignId === null || id === null || content === null) {
    return invalidOutcome();
  }
  return attemptSave(async () => {
    const version = await currentVersion();
    const request = { actorId: user.id, campaignId, id, content, version };
    await serverContainer().useCases.updateWikiPage.execute(request);
    revalidatePath(wikiHref(target.campaignId), 'layout');
  });
}

function parseContent(rawContent: unknown): WikiPageContent | null {
  const parsed = contentSchema.safeParse(rawContent);
  if (!parsed.success) {
    return null;
  }
  const { parentId, templateId } = parsed.data;
  return {
    ...parsed.data,
    parentId: parentId === null ? null : asWikiPageId(parentId),
    templateId: templateId === null ? null : asWikiTemplateId(templateId),
  };
}

function settleImageChange(
  target: { readonly campaignId: string; readonly pageId: string },
  outcome: ActionOutcome<void>,
): FormState {
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(wikiPageHref(target.campaignId, target.pageId), 'layout');
  return { status: 'success', message: '' };
}

async function invalidOutcome(): Promise<SaveOutcome> {
  const state = await invalidInputState();
  return { status: 'error', message: state.status === 'error' ? state.message : '' };
}
