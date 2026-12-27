import {
  asInviteToken,
  createRegistrationInvite,
  type InviteToken,
  redeemInvite,
  type RegistrationInvite,
  releaseInvite,
  revokeInvite,
  type UserId,
} from '@dnd/domain';
import { InviteNotFoundError } from '../errors';
import { inviteExpiry } from '../invites/inviteExpiry';
import { toInviteViews, type InviteView } from '../invites/listInvites';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { RegistrationInviteRepository } from '../ports/registrationInviteRepository';
import type { UnitOfWork } from '../ports/unitOfWork';
import type { UserDirectory } from '../ports/userDirectory';
import { assertInstanceAdmin } from './instanceAdmin';

export interface CreateRegistrationInviteInput {
  readonly actorId: UserId;
  /** null = läuft nie ab */
  readonly validForDays: number | null;
  /** null = beliebig oft nutzbar */
  readonly maxUses: number | null;
}

export class CreateRegistrationInvite {
  constructor(
    private readonly deps: { unitOfWork: UnitOfWork; users: UserDirectory; ids: IdGenerator; clock: Clock },
  ) {}

  async execute(input: CreateRegistrationInviteInput): Promise<{ readonly token: InviteToken }> {
    await assertInstanceAdmin(this.deps.users, input.actorId);
    const now = this.deps.clock.now();
    const invite = createRegistrationInvite({
      token: asInviteToken(this.deps.ids.next()),
      createdBy: input.actorId,
      createdAt: now,
      expiresAt: inviteExpiry(now, input.validForDays),
      maxUses: input.maxUses,
    });
    await this.deps.unitOfWork.run(({ registrationInvites }) => registrationInvites.save(invite));
    return { token: invite.token };
  }
}

export class ListRegistrationInvites {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; users: UserDirectory; clock: Clock }) {}

  async execute(input: { readonly actorId: UserId }): Promise<readonly InviteView[]> {
    await assertInstanceAdmin(this.deps.users, input.actorId);
    const invites = await this.deps.unitOfWork.read(({ registrationInvites }) => registrationInvites.findAll());
    return toInviteViews(invites, this.deps.clock.now());
  }
}

export class RevokeRegistrationInvite {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; users: UserDirectory; clock: Clock }) {}

  async execute(input: { readonly actorId: UserId; readonly token: InviteToken }): Promise<void> {
    await assertInstanceAdmin(this.deps.users, input.actorId);
    await this.deps.unitOfWork.run(async ({ registrationInvites }) => {
      const invite = await load(registrationInvites, input.token);
      await registrationInvites.save(revokeInvite(invite, this.deps.clock.now()));
    });
  }
}

/**
 * Reserviert eine Nutzung, bevor das Konto entsteht: Das Konto liegt außerhalb dieser Transaktion, und so kommen bei
 * gleichzeitigen Registrierungen nie mehr Konten über einen Link, als er erlaubt.
 */
export class ClaimRegistrationInvite {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; clock: Clock }) {}

  async execute(input: { readonly token: InviteToken }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ registrationInvites }) => {
      const invite = await load(registrationInvites, input.token);
      await registrationInvites.save(redeemInvite(invite, this.deps.clock.now()));
    });
  }
}

/** Gibt die reservierte Nutzung zurück, wenn das Konto doch nicht entstand (etwa bei vergebener E-Mail). */
export class ReleaseRegistrationInvite {
  constructor(private readonly deps: { unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly token: InviteToken }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ registrationInvites }) => {
      const invite = await load(registrationInvites, input.token);
      await registrationInvites.save(releaseInvite(invite));
    });
  }
}

async function load(invites: RegistrationInviteRepository, token: InviteToken): Promise<RegistrationInvite> {
  const invite = await invites.findByToken(token);
  if (invite === null) {
    throw new InviteNotFoundError();
  }
  return invite;
}
