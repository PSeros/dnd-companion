import { asInviteToken, asPasswordResetToken, asUserId, InviteNotUsableError } from '@dnd/domain';
import { CampaignTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import {
  AccountNotFoundError,
  InviteNotFoundError,
  NotInstanceAdminError,
  PasswordResetLinkUnusableError,
} from '../errors';

function instanceWithAdmin() {
  const bed = new CampaignTestbed();
  const admin = bed.user('Sina');
  const player = bed.user('Paul');
  return { bed, admin, player };
}

const FOR_ONE_PERSON = { validForDays: 7, maxUses: 1 };

describe('Admin der Instanz', () => {
  it('Given mehrere Konten, When das älteste geprüft wird, Then ist es Admin', async () => {
    const { bed, admin } = instanceWithAdmin();

    const result = await bed.checkInstanceAdmin.execute({ userId: admin });

    expect(result).toBe(true);
  });

  it('Given mehrere Konten, When ein jüngeres geprüft wird, Then ist es kein Admin', async () => {
    const { bed, player } = instanceWithAdmin();

    const result = await bed.checkInstanceAdmin.execute({ userId: player });

    expect(result).toBe(false);
  });
});

describe('Konten', () => {
  it('Given mehrere Konten, When der Admin sie auflistet, Then steht er als Admin zuerst', async () => {
    const { bed, admin } = instanceWithAdmin();

    const accounts = await bed.listAccounts.execute({ actorId: admin });

    expect(accounts.map(({ displayName, admin: isAdmin }) => [displayName, isAdmin])).toEqual([
      ['Sina', true],
      ['Paul', false],
    ]);
  });

  it('Given ein Mitspieler, When er die Konten auflistet, Then fehlt ihm das Recht', async () => {
    const { bed, player } = instanceWithAdmin();

    const list = bed.listAccounts.execute({ actorId: player });

    await expect(list).rejects.toThrow(NotInstanceAdminError);
  });
});

describe('Registrierungslinks', () => {
  it('Given der Admin, When er einen Link erstellt, Then steht der in der Liste', async () => {
    const { bed, admin } = instanceWithAdmin();

    const { token } = await bed.createRegistrationInvite.execute({ actorId: admin, ...FOR_ONE_PERSON });

    const links = await bed.listRegistrationInvites.execute({ actorId: admin });
    expect(links).toEqual([
      {
        token,
        status: 'usable',
        uses: 0,
        maxUses: 1,
        expiresAt: new Date('2026-11-03T18:00:00Z'),
        createdAt: new Date('2026-10-27T18:00:00Z'),
      },
    ]);
  });

  it('Given ein Mitspieler, When er einen Link erstellt, Then fehlt ihm das Recht', async () => {
    const { bed, player } = instanceWithAdmin();

    const create = bed.createRegistrationInvite.execute({ actorId: player, ...FOR_ONE_PERSON });

    await expect(create).rejects.toThrow(NotInstanceAdminError);
  });

  it('Given ein Mitspieler, When er die Links auflistet, Then fehlt ihm das Recht', async () => {
    const { bed, player } = instanceWithAdmin();

    const list = bed.listRegistrationInvites.execute({ actorId: player });

    await expect(list).rejects.toThrow(NotInstanceAdminError);
  });

  it('Given ein Mitspieler, When er einen Link widerruft, Then fehlt ihm das Recht', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token } = await bed.createRegistrationInvite.execute({ actorId: admin, ...FOR_ONE_PERSON });

    const revoke = bed.revokeRegistrationInvite.execute({ actorId: player, token });

    await expect(revoke).rejects.toThrow(NotInstanceAdminError);
  });

  it('Given ein Link, When der Admin ihn widerruft, Then verschwindet er aus der Liste', async () => {
    const { bed, admin } = instanceWithAdmin();
    const { token } = await bed.createRegistrationInvite.execute({ actorId: admin, ...FOR_ONE_PERSON });

    await bed.revokeRegistrationInvite.execute({ actorId: admin, token });

    expect(await bed.listRegistrationInvites.execute({ actorId: admin })).toEqual([]);
  });

  it('Given ein Link für eine Person, When er eingelöst wird, Then zählt die Nutzung', async () => {
    const { bed, admin } = instanceWithAdmin();
    const { token } = await bed.createRegistrationInvite.execute({ actorId: admin, ...FOR_ONE_PERSON });

    await bed.claimRegistrationInvite.execute({ token });

    const [link] = await bed.listRegistrationInvites.execute({ actorId: admin });
    expect(link?.status).toBe('exhausted');
  });

  it('Given ein aufgebrauchter Link, When er erneut eingelöst wird, Then scheitert das', async () => {
    const { bed, admin } = instanceWithAdmin();
    const { token } = await bed.createRegistrationInvite.execute({ actorId: admin, ...FOR_ONE_PERSON });
    await bed.claimRegistrationInvite.execute({ token });

    const claim = bed.claimRegistrationInvite.execute({ token });

    await expect(claim).rejects.toThrow(InviteNotUsableError);
  });

  it('Given ein unbekannter Link, When er eingelöst wird, Then scheitert das', async () => {
    const { bed } = instanceWithAdmin();

    const claim = bed.claimRegistrationInvite.execute({ token: asInviteToken('gibt-es-nicht') });

    await expect(claim).rejects.toThrow(InviteNotFoundError);
  });

  it('Given eine Reservierung, When das Konto scheitert und sie zurückgeht, Then ist der Link wieder nutzbar', async () => {
    const { bed, admin } = instanceWithAdmin();
    const { token } = await bed.createRegistrationInvite.execute({ actorId: admin, ...FOR_ONE_PERSON });
    await bed.claimRegistrationInvite.execute({ token });

    await bed.releaseRegistrationInvite.execute({ token });

    const [link] = await bed.listRegistrationInvites.execute({ actorId: admin });
    expect(link?.status).toBe('usable');
  });
});

describe('Passwort-Links', () => {
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;

  it('Given der Admin, When er einen Link für ein Konto erstellt, Then steht der beim Konto', async () => {
    const { bed, admin, player } = instanceWithAdmin();

    const { token } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });

    const accounts = await bed.listAccounts.execute({ actorId: admin });
    expect(accounts.map(({ displayName, passwordResetLink }) => [displayName, passwordResetLink])).toEqual([
      ['Sina', null],
      ['Paul', { token, expiresAt: new Date('2026-10-28T18:00:00Z') }],
    ]);
  });

  it('Given ein Mitspieler, When er einen Link erstellt, Then fehlt ihm das Recht', async () => {
    const { bed, admin, player } = instanceWithAdmin();

    const create = bed.createPasswordResetLink.execute({ actorId: player, userId: admin });

    await expect(create).rejects.toThrow(NotInstanceAdminError);
  });

  it('Given ein unbekanntes Konto, When der Admin einen Link erstellt, Then scheitert das', async () => {
    const { bed, admin } = instanceWithAdmin();

    const create = bed.createPasswordResetLink.execute({ actorId: admin, userId: asUserId('gibt-es-nicht') });

    await expect(create).rejects.toThrow(AccountNotFoundError);
  });

  it('Given ein Link, When er eingelöst wird, Then gehört er zum Konto', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });

    const { userId } = await bed.claimPasswordResetLink.execute({ token });

    expect(userId).toBe('user-paul');
  });

  it('Given ein eingelöster Link, When er erneut eingelöst wird, Then scheitert das', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });
    await bed.claimPasswordResetLink.execute({ token });

    const claim = bed.claimPasswordResetLink.execute({ token });

    await expect(claim).rejects.toThrow(PasswordResetLinkUnusableError);
  });

  it('Given ein eingelöster Link, When der Admin die Konten auflistet, Then hat das Konto keinen offenen Link', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });
    await bed.claimPasswordResetLink.execute({ token });

    const accounts = await bed.listAccounts.execute({ actorId: admin });

    expect(accounts.map(({ passwordResetLink }) => passwordResetLink)).toEqual([null, null]);
  });

  it('Given ein älterer Link, When der Admin einen neuen erstellt, Then gilt der ältere nicht mehr', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token: older } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });
    await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });

    const claim = bed.claimPasswordResetLink.execute({ token: older });

    await expect(claim).rejects.toThrow(PasswordResetLinkUnusableError);
  });

  it('Given ein Link für ein anderes Konto, When der Admin einen neuen erstellt, Then gilt der andere weiter', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: admin });
    await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });

    const preview = await bed.previewPasswordReset.execute({ token });

    expect(preview).toEqual({ displayName: 'Sina' });
  });

  it('Given ein Link älter als einen Tag, When er eingelöst wird, Then scheitert das', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });
    bed.clock.advanceBy(ONE_DAY_MS);

    const claim = bed.claimPasswordResetLink.execute({ token });

    await expect(claim).rejects.toThrow(PasswordResetLinkUnusableError);
  });

  it('Given ein unbekannter Link, When er eingelöst wird, Then scheitert das', async () => {
    const { bed } = instanceWithAdmin();

    const claim = bed.claimPasswordResetLink.execute({ token: asPasswordResetToken('gibt-es-nicht') });

    await expect(claim).rejects.toThrow(PasswordResetLinkUnusableError);
  });

  it('Given ein offener Link, When er angesehen wird, Then nennt er das Konto', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });

    const preview = await bed.previewPasswordReset.execute({ token });

    expect(preview).toEqual({ displayName: 'Paul' });
  });

  it('Given ein eingelöster Link, When er angesehen wird, Then gibt es nichts zu sehen', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });
    await bed.claimPasswordResetLink.execute({ token });

    const preview = await bed.previewPasswordReset.execute({ token });

    expect(preview).toBeNull();
  });

  it('Given ein eingelöster Link, When das Passwort scheitert und er zurückgeht, Then ist er wieder nutzbar', async () => {
    const { bed, admin, player } = instanceWithAdmin();
    const { token } = await bed.createPasswordResetLink.execute({ actorId: admin, userId: player });
    await bed.claimPasswordResetLink.execute({ token });

    await bed.releasePasswordResetLink.execute({ token });

    expect(await bed.previewPasswordReset.execute({ token })).toEqual({ displayName: 'Paul' });
  });
});
