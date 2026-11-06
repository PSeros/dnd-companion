import type { AccountSummary, UserDirectory, UserSummary } from '@dnd/application';
import type { UserId } from '@dnd/domain';

const ACCOUNT_DEFAULTS = { email: 'konto@example.test', createdAt: new Date('2026-10-27T18:00:00Z'), campaignCount: 0 };

/** Die Reihenfolge von `add` steht für das Alter der Konten. */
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

  oldestUserId(): Promise<UserId | null> {
    const [oldest] = this.users.keys();
    return Promise.resolve(oldest ?? null);
  }

  listAccounts(): Promise<readonly AccountSummary[]> {
    return Promise.resolve([...this.users.values()].map((user) => ({ ...ACCOUNT_DEFAULTS, ...user })));
  }
}
