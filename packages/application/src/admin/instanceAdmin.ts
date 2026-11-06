import type { UserId } from '@dnd/domain';
import { NotInstanceAdminError } from '../errors';
import type { UserDirectory } from '../ports/userDirectory';

/** Das älteste Konto hat die Instanz eingerichtet und verwaltet sie. */
export async function isInstanceAdmin(users: UserDirectory, userId: UserId): Promise<boolean> {
  return (await users.oldestUserId()) === userId;
}

export async function assertInstanceAdmin(users: UserDirectory, userId: UserId): Promise<void> {
  if (!(await isInstanceAdmin(users, userId))) {
    throw new NotInstanceAdminError();
  }
}

export class CheckInstanceAdmin {
  constructor(private readonly deps: { users: UserDirectory }) {}

  execute(input: { readonly userId: UserId }): Promise<boolean> {
    return isInstanceAdmin(this.deps.users, input.userId);
  }
}
