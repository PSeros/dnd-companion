import {
  asNoteId,
  type Campaign,
  type CampaignId,
  canDeleteNote,
  createNote,
  isVisibleTo,
  type Note,
  type NoteContent,
  type NoteId,
  NotePermissionError,
  reviseNote,
  type TaskChange,
  type UserId,
  withNotePinned,
  withNoteTask,
} from '@dnd/domain';
import { loadCampaignForMember } from '../campaigns/loadCampaignForMember';
import { ConcurrentModificationError, NoteNotFoundError } from '../errors';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { NoteRepository } from '../ports/noteRepository';
import type { Repositories, UnitOfWork } from '../ports/unitOfWork';
import type { UserDirectory } from '../ports/userDirectory';
import { type NoteView, notesSeenBy } from './noteView';

interface NoteTarget {
  readonly actorId: UserId;
  readonly campaignId: CampaignId;
  readonly id: NoteId;
}

/** Alles, was der Benutzer sehen darf; suchen, filtern und sortieren geschieht auf der Pinnwand. */
export class ListNotes {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly users: UserDirectory }) {}

  async execute(input: { readonly actorId: UserId; readonly campaignId: CampaignId }): Promise<readonly NoteView[]> {
    const { campaign, notes } = await this.deps.unitOfWork.read(async (repositories) => {
      const member = await loadCampaignForMember(repositories.campaigns, input.campaignId, input.actorId);
      return { campaign: member, notes: await repositories.notes.findByCampaign(member.id) };
    });
    const visible = notes.filter((note) => isVisibleTo(note, input.actorId));
    const authors = await this.deps.users.findByIds(visible.map((note) => note.authorId));
    return notesSeenBy(campaign, { notes: visible, authors, userId: input.actorId });
  }
}

export class CreateNote {
  constructor(
    private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock; readonly ids: IdGenerator },
  ) {}

  async execute(input: {
    readonly actorId: UserId;
    readonly campaignId: CampaignId;
    readonly content: NoteContent;
  }): Promise<{ readonly id: NoteId }> {
    return this.deps.unitOfWork.run(async ({ campaigns, notes, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const note = createNote(campaign, {
        id: asNoteId(this.deps.ids.next()),
        actorId: input.actorId,
        content: input.content,
        now: this.deps.clock.now(),
      });
      await notes.save(note);
      await events.record(campaign.id, { topics: ['notes'] });
      return { id: note.id };
    });
  }
}

export class UpdateNote {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: NoteTarget & { readonly content: NoteContent; readonly version: number }): Promise<void> {
    await changeNote(this.deps.unitOfWork, input, (campaign, note) => {
      if (note.version !== input.version) {
        throw new ConcurrentModificationError('Note', input.id);
      }
      return reviseNote(campaign, note, {
        actorId: input.actorId,
        content: input.content,
        now: this.deps.clock.now(),
      });
    });
  }
}

/** Nach einem Konflikt: Die Fassung des Verfassers ersetzt den neuesten Stand, Geheimblöcke bleiben trotzdem erhalten. */
export class OverwriteNote {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: NoteTarget & { readonly content: NoteContent }): Promise<void> {
    await changeNote(this.deps.unitOfWork, input, (campaign, note) =>
      reviseNote(campaign, note, { actorId: input.actorId, content: input.content, now: this.deps.clock.now() }),
    );
  }
}

export class SetNotePinned {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: NoteTarget & { readonly pinned: boolean }): Promise<void> {
    await changeNote(this.deps.unitOfWork, input, (_campaign, note) =>
      withNotePinned(note, { actorId: input.actorId, pinned: input.pinned, now: this.deps.clock.now() }),
    );
  }
}

/** Ohne `version`: Ein Häkchen gilt für seine Zeile, egal was sonst inzwischen abgehakt wurde. */
export class SetNoteTask {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork; readonly clock: Clock }) {}

  async execute(input: NoteTarget & { readonly task: TaskChange }): Promise<void> {
    await changeNote(this.deps.unitOfWork, input, (campaign, note) =>
      withNoteTask(campaign, note, { actorId: input.actorId, task: input.task, now: this.deps.clock.now() }),
    );
  }
}

export class DeleteNote {
  constructor(private readonly deps: { readonly unitOfWork: UnitOfWork }) {}

  async execute(input: NoteTarget): Promise<void> {
    await this.deps.unitOfWork.run(async ({ campaigns, notes, events }) => {
      const campaign = await loadCampaignForMember(campaigns, input.campaignId, input.actorId);
      const stored = await loadVisibleNote(notes, input);
      if (!canDeleteNote(campaign, stored, input.actorId)) {
        throw new NotePermissionError();
      }
      await notes.delete(stored.id);
      await events.record(campaign.id, { topics: ['notes'] });
    });
  }
}

function changeNote(
  unitOfWork: UnitOfWork,
  target: NoteTarget,
  change: (campaign: Campaign, note: Note) => Note,
): Promise<void> {
  return unitOfWork.run(async ({ campaigns, notes, events }: Repositories) => {
    const campaign = await loadCampaignForMember(campaigns, target.campaignId, target.actorId);
    await notes.save(change(campaign, await loadVisibleNote(notes, target)));
    await events.record(campaign.id, { topics: ['notes'] });
  });
}

/** Fremde und verborgene Notizen verhalten sich gleich: Ihre Existenz wird nicht verraten. */
async function loadVisibleNote(repository: NoteRepository, target: NoteTarget): Promise<Note> {
  const note = await repository.findById(target.id);
  if (note === null || note.campaignId !== target.campaignId || !isVisibleTo(note, target.actorId)) {
    throw new NoteNotFoundError(target.id);
  }
  return note;
}
