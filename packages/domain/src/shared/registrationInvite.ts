import type { InviteToken, UserId } from './ids';
import { assertValidInviteLimits, type InviteUsage } from './inviteLifecycle';

/** Erlaubt ein neues Konto, ohne schon einem Abenteuer beizutreten. */
export interface RegistrationInvite extends InviteUsage {
  readonly token: InviteToken;
  readonly createdBy: UserId;
  readonly createdAt: Date;
  readonly version: number;
}

export type NewRegistrationInvite = Pick<
  RegistrationInvite,
  'token' | 'createdBy' | 'createdAt' | 'expiresAt' | 'maxUses'
>;

export function createRegistrationInvite(input: NewRegistrationInvite): RegistrationInvite {
  assertValidInviteLimits(input);
  return { ...input, uses: 0, revokedAt: null, version: 0 };
}
