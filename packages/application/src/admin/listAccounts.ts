import type { PasswordResetLink, PasswordResetToken, UserId } from '@dnd/domain';
import type { Clock } from '../ports/clock';
import type { UnitOfWork } from '../ports/unitOfWork';
import type { AccountSummary, UserDirectory } from '../ports/userDirectory';
import { assertInstanceAdmin } from './instanceAdmin';
import { openPasswordResetLinks } from './passwordResetLinks';

export interface PasswordResetLinkView {
  readonly token: PasswordResetToken;
  readonly expiresAt: Date;
}

export interface AccountView extends AccountSummary {
  readonly admin: boolean;
  /** Der noch offene Link, falls der Admin einen erstellt hat */
  readonly passwordResetLink: PasswordResetLinkView | null;
}

export class ListAccounts {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; users: UserDirectory; clock: Clock }) {}

  async execute(input: { readonly actorId: UserId }): Promise<readonly AccountView[]> {
    await assertInstanceAdmin(this.deps.users, input.actorId);
    const [accounts, links] = await Promise.all([
      this.deps.users.listAccounts(),
      this.deps.unitOfWork.read(({ passwordResetLinks }) => passwordResetLinks.findAll()),
    ]);
    const open = openPasswordResetLinks(links, this.deps.clock.now());
    return accounts.map((account, index) => ({
      ...account,
      admin: index === 0,
      passwordResetLink: linkViewFor(open, account.id),
    }));
  }
}

function linkViewFor(links: readonly PasswordResetLink[], userId: UserId): PasswordResetLinkView | null {
  const link = links.find((candidate) => candidate.userId === userId);
  return link === undefined ? null : { token: link.token, expiresAt: link.expiresAt };
}
