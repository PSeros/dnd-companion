import { describe, expect, it } from 'vitest';
import { asInviteToken, asUserId } from './ids';
import { InvalidInviteError, inviteStatus, InviteNotUsableError, redeemInvite, releaseInvite } from './inviteLifecycle';
import { createRegistrationInvite, type RegistrationInvite } from './registrationInvite';

const CREATED_AT = new Date('2026-11-06T18:00:00Z');

function aLinkForOnePerson(): RegistrationInvite {
  return createRegistrationInvite({
    token: asInviteToken('token-1'),
    createdBy: asUserId('admin'),
    createdAt: CREATED_AT,
    expiresAt: null,
    maxUses: 1,
  });
}

describe('Registrierungslink', () => {
  it('Given ein neuer Link, When sein Status geprüft wird, Then ist er nutzbar', () => {
    const link = aLinkForOnePerson();

    const status = inviteStatus(link, CREATED_AT);

    expect(status).toBe('usable');
  });

  it('Given null Nutzungen erlaubt, When der Link erstellt wird, Then ist er ungültig', () => {
    const create = () =>
      createRegistrationInvite({
        token: asInviteToken('token-1'),
        createdBy: asUserId('admin'),
        createdAt: CREATED_AT,
        expiresAt: null,
        maxUses: 0,
      });

    expect(create).toThrow(InvalidInviteError);
  });

  it('Given ein Link für eine Person, When er eingelöst wird, Then ist er aufgebraucht', () => {
    const link = aLinkForOnePerson();

    const redeemed = redeemInvite(link, CREATED_AT);

    expect(inviteStatus(redeemed, CREATED_AT)).toBe('exhausted');
  });

  it('Given ein aufgebrauchter Link, When er erneut eingelöst wird, Then scheitert das', () => {
    const redeemed = redeemInvite(aLinkForOnePerson(), CREATED_AT);

    const redeemAgain = () => redeemInvite(redeemed, CREATED_AT);

    expect(redeemAgain).toThrow(InviteNotUsableError);
  });

  it('Given ein eingelöster Link, When die Nutzung zurückgegeben wird, Then ist er wieder nutzbar', () => {
    const redeemed = redeemInvite(aLinkForOnePerson(), CREATED_AT);

    const released = releaseInvite(redeemed);

    expect(inviteStatus(released, CREATED_AT)).toBe('usable');
  });

  it('Given ein ungenutzter Link, When eine Nutzung zurückgegeben wird, Then bleibt es bei null', () => {
    const link = aLinkForOnePerson();

    const released = releaseInvite(link);

    expect(released.uses).toBe(0);
  });
});
