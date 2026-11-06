'use server';

import {
  asUserId,
  type CampaignId,
  MAX_WIKI_BODY_LENGTH,
  type NoteContent,
  type NoteId,
  VISIBILITIES,
} from '@dnd/domain';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { serverContainer } from '@/server/compositionRoot';
import { requireUser } from '@/server/session';
import { attemptAction, invalidInputState } from '../shared/attemptAction';
import type { FormState } from '../shared/formState';
import { attemptSave, type SaveOutcome } from '../shared/saveOutcome';
import { parseCampaignId } from '../wiki/wikiParams';
import { notesHref, parseNoteId } from './noteParams';

const contentSchema = z.strictObject({
  title: z.string().max(400),
  body: z.string().max(MAX_WIKI_BODY_LENGTH * 2),
  visibility: z.enum(VISIBILITIES),
  sharedWith: z.array(z.string().min(1)).max(100),
});

const taskSchema = z.strictObject({
  line: z.number().int().positive(),
  text: z.string().max(MAX_WIKI_BODY_LENGTH),
  checked: z.boolean(),
});

interface NoteTarget {
  readonly campaignId: string;
  readonly noteId: string;
}

interface ParsedTarget {
  readonly actorId: Awaited<ReturnType<typeof requireUser>>['id'];
  readonly campaignId: CampaignId;
  readonly id: NoteId;
}

export async function createNoteAction(rawCampaignId: string, rawContent: unknown): Promise<SaveOutcome> {
  const user = await requireUser();
  const campaignId = parseCampaignId(rawCampaignId);
  const content = parseContent(rawContent);
  if (campaignId === null || content === null) {
    return invalidOutcome();
  }
  return attemptSave(async () => {
    await serverContainer().useCases.createNote.execute({ actorId: user.id, campaignId, content });
    revalidatePath(notesHref(rawCampaignId));
  });
}

export async function saveNoteAction(
  target: NoteTarget,
  input: { readonly content: unknown; readonly version: number },
): Promise<SaveOutcome> {
  const parsed = await parseTarget(target);
  const content = parseContent(input.content);
  if (parsed === null || content === null) {
    return invalidOutcome();
  }
  return attemptSave(async () => {
    await serverContainer().useCases.updateNote.execute({ ...parsed, content, version: input.version });
    revalidatePath(notesHref(target.campaignId));
  });
}

/** Nach einem Konflikt: Die eigene Fassung ersetzt den neuesten Stand. */
export async function overwriteNoteAction(target: NoteTarget, rawContent: unknown): Promise<SaveOutcome> {
  const parsed = await parseTarget(target);
  const content = parseContent(rawContent);
  if (parsed === null || content === null) {
    return invalidOutcome();
  }
  return attemptSave(async () => {
    await serverContainer().useCases.overwriteNote.execute({ ...parsed, content });
    revalidatePath(notesHref(target.campaignId));
  });
}

export async function setNotePinnedAction(target: NoteTarget, rawPinned: unknown): Promise<FormState> {
  const parsed = await parseTarget(target);
  const pinned = z.boolean().safeParse(rawPinned);
  if (parsed === null || !pinned.success) {
    return invalidInputState();
  }
  return settle(target, () => serverContainer().useCases.setNotePinned.execute({ ...parsed, pinned: pinned.data }));
}

export async function setNoteTaskAction(target: NoteTarget, rawTask: unknown): Promise<FormState> {
  const parsed = await parseTarget(target);
  const task = taskSchema.safeParse(rawTask);
  if (parsed === null || !task.success) {
    return invalidInputState();
  }
  return settle(target, () => serverContainer().useCases.setNoteTask.execute({ ...parsed, task: task.data }));
}

export async function deleteNoteAction(target: NoteTarget): Promise<FormState> {
  const parsed = await parseTarget(target);
  if (parsed === null) {
    return invalidInputState();
  }
  return settle(target, () => serverContainer().useCases.deleteNote.execute(parsed));
}

async function parseTarget(target: NoteTarget): Promise<ParsedTarget | null> {
  const user = await requireUser();
  const campaignId = parseCampaignId(target.campaignId);
  const id = parseNoteId(target.noteId);
  return campaignId === null || id === null ? null : { actorId: user.id, campaignId, id };
}

function parseContent(raw: unknown): NoteContent | null {
  const parsed = contentSchema.safeParse(raw);
  if (!parsed.success) {
    return null;
  }
  const { title, body, visibility, sharedWith } = parsed.data;
  return { title, body, audience: { visibility, sharedWith: sharedWith.map(asUserId) } };
}

async function settle(target: NoteTarget, work: () => Promise<void>): Promise<FormState> {
  const outcome = await attemptAction(work);
  if (!outcome.ok) {
    return outcome.state;
  }
  revalidatePath(notesHref(target.campaignId));
  return { status: 'success', message: '' };
}

async function invalidOutcome(): Promise<SaveOutcome> {
  const state = await invalidInputState();
  return { status: 'error', message: state.status === 'error' ? state.message : '' };
}
