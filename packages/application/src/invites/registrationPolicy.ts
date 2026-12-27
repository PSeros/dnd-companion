import { type InviteToken, inviteStatus, type InviteUsage } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { ReadRepositories, UnitOfWork } from '../ports/unitOfWork';
import type { UserDirectory } from '../ports/userDirectory';

export type RegistrationVerdict = 'allowed' | 'inviteRequired' | 'inviteUnusable';

export interface RegistrationRequest {
  /** Einladung zu einem Abenteuer: Sie wird erst beim Beitritt genutzt. */
  readonly invite: InviteToken | null;
  /** Registrierungslink: Das Konto verbraucht eine Nutzung. */
  readonly registrationInvite: InviteToken | null;
}

/** Ob jemand ein Konto anlegen darf; die Registrierung fragt vor jedem neuen Konto. */
export interface RegistrationPolicy {
  check(input: RegistrationRequest): Promise<RegistrationVerdict>;
}

/** Jeder darf sich registrieren, etwa in der Entwicklung und in Akzeptanztests. */
export class OpenRegistration implements RegistrationPolicy {
  check(): Promise<RegistrationVerdict> {
    return Promise.resolve('allowed');
  }
}

/**
 * Für öffentlich erreichbare Instanzen: Das erste Konto richtet sie ein, danach braucht jede Registrierung einen
 * nutzbaren Registrierungslink oder Einladungslink zu einem Abenteuer.
 */
export class InviteOnlyRegistration implements RegistrationPolicy {
  constructor(private readonly deps: { users: UserDirectory; unitOfWork: UnitOfWork; clock: Clock }) {}

  async check(input: RegistrationRequest): Promise<RegistrationVerdict> {
    if (!(await this.deps.users.hasAnyUser())) {
      return 'allowed';
    }
    if (input.invite === null && input.registrationInvite === null) {
      return 'inviteRequired';
    }
    return (await this.isUsable(input)) ? 'allowed' : 'inviteUnusable';
  }

  private isUsable(input: RegistrationRequest): Promise<boolean> {
    return this.deps.unitOfWork.read(async (repositories) => {
      const invite = await findInvite(repositories, input);
      return invite !== null && inviteStatus(invite, this.deps.clock.now()) === 'usable';
    });
  }
}

function findInvite(repositories: ReadRepositories, input: RegistrationRequest): Promise<InviteUsage | null> {
  if (input.registrationInvite !== null) {
    return repositories.registrationInvites.findByToken(input.registrationInvite);
  }
  return input.invite === null ? Promise.resolve(null) : repositories.invites.findByToken(input.invite);
}
