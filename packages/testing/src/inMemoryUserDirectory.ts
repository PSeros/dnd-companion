import type { UserDirectory, UserSummary } from '@dnd/application';
import type { UserId } from '@dnd/domain';

export class InMemoryUserDirectory implements UserDirectory {
  private readonly users = new Map<UserId, UserSummary>();

  add(user: UserSummary): void {
    this.users.set(user.id, user);
  }

  async findByIds(ids: readonly UserId[]): Promise<readonly UserSummary[]> {
    return ids.flatMap((id) => this.users.get(id) ?? []);
  }

  hasAnyUser(): Promise<boolean> {
    return Promise.resolve(this.users.size > 0);
  }
}
