import {
  AddSessionContribution,
  CreatePlaySession,
  DeletePlaySession,
  DeleteSessionContribution,
  GetPlaySession,
  ListPlaySessions,
  UpdatePlaySession,
  UpdateSessionContribution,
} from '@dnd/application';
import { SequentialIdGenerator } from './sequentialIdGenerator';
import { WikiTestbed } from './wikiTestbed';

/** Test-DSL für Sessions: Abenteuer und Wiki plus Sessions und Beiträge */
export class SessionsTestbed extends WikiTestbed {
  private readonly sessionDeps = {
    unitOfWork: this.unitOfWork,
    clock: this.clock,
    users: this.users,
    ids: new SequentialIdGenerator('session'),
  };

  readonly listPlaySessions = new ListPlaySessions(this.sessionDeps);
  readonly getPlaySession = new GetPlaySession(this.sessionDeps);
  readonly createPlaySession = new CreatePlaySession(this.sessionDeps);
  readonly updatePlaySession = new UpdatePlaySession(this.sessionDeps);
  readonly deletePlaySession = new DeletePlaySession(this.sessionDeps);
  readonly addContribution = new AddSessionContribution(this.sessionDeps);
  readonly updateContribution = new UpdateSessionContribution(this.sessionDeps);
  readonly deleteContribution = new DeleteSessionContribution(this.sessionDeps);
}
