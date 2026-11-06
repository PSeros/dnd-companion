import { asInviteToken, InviteNotUsableError } from '@dnd/domain';
import { CampaignTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { InviteNotFoundError, NotInstanceAdminError } from '../errors';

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
