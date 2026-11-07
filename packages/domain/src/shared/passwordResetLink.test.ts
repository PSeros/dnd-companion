import { describe, expect, it } from 'vitest';
import { asPasswordResetToken, asUserId } from './ids';
import { InvalidInviteError, InviteNotUsableError, redeemInvite } from './inviteLifecycle';
import { createPasswordResetLink } from './passwordResetLink';

const CREATED_AT = new Date('2026-11-07T18:00:00Z');

describe('Passwort-Link', () => {
  it('Given ein eingelöster Link, When er noch einmal eingelöst wird, Then scheitert das', () => {
    const link = createPasswordResetLink({
      token: asPasswordResetToken('token-1'),
      userId: asUserId('paul'),
      createdAt: CREATED_AT,
      expiresAt: new Date('2026-11-08T18:00:00Z'),
    });
    const used = redeemInvite(link, CREATED_AT);

    const redeemAgain = () => redeemInvite(used, CREATED_AT);

    expect(redeemAgain).toThrow(InviteNotUsableError);
  });

  it('Given ein Ablauf vor der Erstellung, When der Link erstellt wird, Then ist er ungültig', () => {
    const create = () =>
      createPasswordResetLink({
        token: asPasswordResetToken('token-1'),
        userId: asUserId('paul'),
        createdAt: CREATED_AT,
        expiresAt: CREATED_AT,
      });

    expect(create).toThrow(InvalidInviteError);
  });
});
