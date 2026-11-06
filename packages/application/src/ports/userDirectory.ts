import type { UserId } from '@dnd/domain';

export interface UserSummary {
  readonly id: UserId;
  readonly displayName: string;
}

export interface AccountSummary extends UserSummary {
  readonly email: string;
  readonly createdAt: Date;
  readonly campaignCount: number;
}

export interface UserDirectory {
  findByIds(ids: readonly UserId[]): Promise<readonly UserSummary[]>;
  hasAnyUser(): Promise<boolean>;
  oldestUserId(): Promise<UserId | null>;
  /** Älteste Konten zuerst */
  listAccounts(): Promise<readonly AccountSummary[]>;
}
