import {
  CreateNote,
  DeleteNote,
  ListNotes,
  OverwriteNote,
  SetNotePinned,
  SetNoteTask,
  UpdateNote,
} from '@dnd/application';
import { SequentialIdGenerator } from './sequentialIdGenerator';
import { WikiTestbed } from './wikiTestbed';

/** Test-DSL für Notizen: Abenteuer und Wiki plus die Pinnwand */
export class NotesTestbed extends WikiTestbed {
  private readonly noteDeps = {
    unitOfWork: this.unitOfWork,
    clock: this.clock,
    users: this.users,
    ids: new SequentialIdGenerator('note'),
  };

  readonly listNotes = new ListNotes(this.noteDeps);
  readonly createNote = new CreateNote(this.noteDeps);
  readonly updateNote = new UpdateNote(this.noteDeps);
  readonly overwriteNote = new OverwriteNote(this.noteDeps);
  readonly setNotePinned = new SetNotePinned(this.noteDeps);
  readonly setNoteTask = new SetNoteTask(this.noteDeps);
  readonly deleteNote = new DeleteNote(this.noteDeps);
}
