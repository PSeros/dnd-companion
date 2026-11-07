import type { PasswordResetLink, PasswordResetToken } from '@dnd/domain';

export interface PasswordResetLinkRepository {
  findByToken(token: PasswordResetToken): Promise<PasswordResetLink | null>;
  findAll(): Promise<readonly PasswordResetLink[]>;
  save(link: PasswordResetLink): Promise<void>;
}
