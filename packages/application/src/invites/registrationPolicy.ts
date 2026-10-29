import { type InviteToken, inviteStatus } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import type { UserDirectory } from '../ports/userDirectory';

export type RegistrationVerdict = 'allowed' | 'inviteRequired' | 'inviteUnusable';

/** Ob jemand ein Konto anlegen darf; die Registrierung fragt vor jedem neuen Konto. */
export interface RegistrationPolicy {
  check(input: { readonly invite: InviteToken | null }): Promise<RegistrationVerdict>;
}

/** Jeder darf sich registrieren, etwa in der Entwicklung und in Akzeptanztests. */
export class OpenRegistration implements RegistrationPolicy {
  check(): Promise<RegistrationVerdict> {
    return Promise.resolve('allowed');
  }
}

/**
 * Für öffentlich erreichbare Instanzen: Das erste Konto richtet sie ein, danach braucht jede Registrierung einen
 * nutzbaren Einladungslink zu einem Abenteuer.
 */
export class InviteOnlyRegistration implements RegistrationPolicy {
  constructor(private readonly deps: { users: UserDirectory; unitOfWork: UnitOfWork; clock: Clock }) {}

  async check(input: { readonly invite: InviteToken | null }): Promise<RegistrationVerdict> {
    if (!(await this.deps.users.hasAnyUser())) {
      return 'allowed';
    }
    if (input.invite === null) {
      return 'inviteRequired';
    }
    return (await this.isUsable(input.invite)) ? 'allowed' : 'inviteUnusable';
  }

  private isUsable(token: InviteToken): Promise<boolean> {
    return this.deps.unitOfWork.run(async ({ invites }) => {
      const invite = await invites.findByToken(token);
      return invite !== null && inviteStatus(invite, this.deps.clock.now()) === 'usable';
    });
  }
}
