import { asInviteToken } from '@dnd/domain';
import { CampaignTestbed } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import { OpenRegistration } from './registrationPolicy';

async function instanceWithInvite() {
  const bed = new CampaignTestbed();
  const gm = bed.user('Sl');
  const campaignId = await bed.campaignLedBy(gm);
  const { token } = await bed.createInvite.execute({
    actorId: gm,
    campaignId,
    validForDays: 7,
    maxUses: null,
  });
  return { bed, gm, token };
}

describe('Registrierung nur per Einladung', () => {
  it('Given eine leere Instanz, When sich jemand ohne Einladung registriert, Then ist das erste Konto erlaubt', async () => {
    const bed = new CampaignTestbed();

    const verdict = await bed.inviteOnlyRegistration.check({ invite: null, registrationInvite: null });

    expect(verdict).toBe('allowed');
  });

  it('Given es gibt Konten, When sich jemand ohne Einladung registriert, Then braucht er einen Link', async () => {
    const { bed } = await instanceWithInvite();

    const verdict = await bed.inviteOnlyRegistration.check({ invite: null, registrationInvite: null });

    expect(verdict).toBe('inviteRequired');
  });

  it('Given eine nutzbare Einladung, When sich jemand mit ihr registriert, Then ist das erlaubt', async () => {
    const { bed, token } = await instanceWithInvite();

    const verdict = await bed.inviteOnlyRegistration.check({ invite: token, registrationInvite: null });

    expect(verdict).toBe('allowed');
  });

  it('Given eine widerrufene Einladung, When sich jemand mit ihr registriert, Then ist sie unbrauchbar', async () => {
    const { bed, gm, token } = await instanceWithInvite();
    await bed.revokeInvite.execute({ actorId: gm, token });

    const verdict = await bed.inviteOnlyRegistration.check({ invite: token, registrationInvite: null });

    expect(verdict).toBe('inviteUnusable');
  });

  it('Given ein unbekannter Link, When sich jemand mit ihm registriert, Then ist er unbrauchbar', async () => {
    const { bed } = await instanceWithInvite();

    const verdict = await bed.inviteOnlyRegistration.check({
      invite: asInviteToken('gibt-es-nicht'),
      registrationInvite: null,
    });

    expect(verdict).toBe('inviteUnusable');
  });

  it('Given ein nutzbarer Registrierungslink, When sich jemand mit ihm registriert, Then ist das erlaubt', async () => {
    const { bed, gm } = await instanceWithInvite();
    const { token } = await bed.createRegistrationInvite.execute({ actorId: gm, validForDays: 7, maxUses: 1 });

    const verdict = await bed.inviteOnlyRegistration.check({ invite: null, registrationInvite: token });

    expect(verdict).toBe('allowed');
  });

  it('Given ein aufgebrauchter Registrierungslink, When sich jemand mit ihm registriert, Then ist er unbrauchbar', async () => {
    const { bed, gm } = await instanceWithInvite();
    const { token } = await bed.createRegistrationInvite.execute({ actorId: gm, validForDays: 7, maxUses: 1 });
    await bed.claimRegistrationInvite.execute({ token });

    const verdict = await bed.inviteOnlyRegistration.check({ invite: null, registrationInvite: token });

    expect(verdict).toBe('inviteUnusable');
  });

  it('Given ein Registrierungslink, When er als Abenteuer-Einladung ausgegeben wird, Then gilt er nicht', async () => {
    const { bed, gm } = await instanceWithInvite();
    const { token } = await bed.createRegistrationInvite.execute({ actorId: gm, validForDays: 7, maxUses: 1 });

    const verdict = await bed.inviteOnlyRegistration.check({ invite: token, registrationInvite: null });

    expect(verdict).toBe('inviteUnusable');
  });
});

describe('Offene Registrierung', () => {
  it('Given eine offene Instanz, When sich jemand ohne Einladung registriert, Then ist das erlaubt', async () => {
    const verdict = await new OpenRegistration().check();

    expect(verdict).toBe('allowed');
  });
});
