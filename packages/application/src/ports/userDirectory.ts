import type { UserId } from '@dnd/domain';

export interface UserSummary {
  readonly id: UserId;
  readonly displayName: string;
}

export interface UserDirectory {
  findByIds(ids: readonly UserId[]): Promise<readonly UserSummary[]>;
  hasAnyUser(): Promise<boolean>;
}
