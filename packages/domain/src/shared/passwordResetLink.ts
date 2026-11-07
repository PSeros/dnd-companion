import type { PasswordResetToken, UserId } from './ids';
import { assertValidInviteLimits, type InviteUsage } from './inviteLifecycle';

/** Setzt das Passwort eines Kontos einmalig neu; die App verschickt keine E-Mails, den Link gibt der Admin weiter. */
export interface PasswordResetLink extends InviteUsage {
  readonly token: PasswordResetToken;
  readonly userId: UserId;
  readonly createdAt: Date;
  readonly expiresAt: Date;
  readonly version: number;
}

export type NewPasswordResetLink = Pick<PasswordResetLink, 'token' | 'userId' | 'createdAt' | 'expiresAt'>;

export function createPasswordResetLink(input: NewPasswordResetLink): PasswordResetLink {
  const link = { ...input, maxUses: 1, uses: 0, revokedAt: null, version: 0 };
  assertValidInviteLimits(link);
  return link;
}
