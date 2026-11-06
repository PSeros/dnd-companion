import type { UserId } from '@dnd/domain';
import type { AccountSummary, UserDirectory } from '../ports/userDirectory';
import { assertInstanceAdmin } from './instanceAdmin';

export interface AccountView extends AccountSummary {
  readonly admin: boolean;
}

export class ListAccounts {
  constructor(private readonly deps: { users: UserDirectory }) {}

  async execute(input: { readonly actorId: UserId }): Promise<readonly AccountView[]> {
    await assertInstanceAdmin(this.deps.users, input.actorId);
    const accounts = await this.deps.users.listAccounts();
    return accounts.map((account, index) => ({ ...account, admin: index === 0 }));
  }
}
