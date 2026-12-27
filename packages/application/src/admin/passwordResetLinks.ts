import {
  asPasswordResetToken,
  createPasswordResetLink,
  inviteStatus,
  type PasswordResetLink,
  type PasswordResetToken,
  redeemInvite,
  releaseInvite,
  revokeInvite,
  type UserId,
} from '@dnd/domain';
import { AccountNotFoundError, PasswordResetLinkUnusableError } from '../errors';
import type { Clock } from '../ports/clock';
import type { IdGenerator } from '../ports/idGenerator';
import type { PasswordResetLinkRepository } from '../ports/passwordResetLinkRepository';
import type { UnitOfWork } from '../ports/unitOfWork';
import type { UserDirectory } from '../ports/userDirectory';
import { assertInstanceAdmin } from './instanceAdmin';

/** Kurz genug, dass ein liegengebliebener Link im Chat nicht lange ein Konto öffnet. */
export const PASSWORD_RESET_LINK_VALIDITY_HOURS = 24;
const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;

export class CreatePasswordResetLink {
  constructor(
    private readonly deps: { unitOfWork: UnitOfWork; users: UserDirectory; ids: IdGenerator; clock: Clock },
  ) {}

  /** Ein neuer Link ersetzt alle offenen Links desselben Kontos. */
  async execute(input: {
    readonly actorId: UserId;
    readonly userId: UserId;
  }): Promise<{ readonly token: PasswordResetToken }> {
    await assertInstanceAdmin(this.deps.users, input.actorId);
    await this.assertAccountExists(input.userId);
    const now = this.deps.clock.now();
    const link = createPasswordResetLink({
      token: asPasswordResetToken(this.deps.ids.next()),
      userId: input.userId,
      createdAt: now,
      expiresAt: new Date(now.getTime() + PASSWORD_RESET_LINK_VALIDITY_HOURS * MILLISECONDS_PER_HOUR),
    });
    await this.deps.unitOfWork.run(async ({ passwordResetLinks }) => {
      await revokeOpenLinks(passwordResetLinks, input.userId, now);
      await passwordResetLinks.save(link);
    });
    return { token: link.token };
  }

  private async assertAccountExists(userId: UserId): Promise<void> {
    const [account] = await this.deps.users.findByIds([userId]);
    if (account === undefined) {
      throw new AccountNotFoundError(userId);
    }
  }
}

export interface PasswordResetPreview {
  readonly displayName: string;
}

export class PreviewPasswordReset {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; users: UserDirectory; clock: Clock }) {}

  /** null, solange der Link nicht nutzbar ist. */
  async execute(input: { readonly token: PasswordResetToken }): Promise<PasswordResetPreview | null> {
    const link = await this.deps.unitOfWork.read(({ passwordResetLinks }) =>
      passwordResetLinks.findByToken(input.token),
    );
    if (link === null || inviteStatus(link, this.deps.clock.now()) !== 'usable') {
      return null;
    }
    const [account] = await this.deps.users.findByIds([link.userId]);
    return account === undefined ? null : { displayName: account.displayName };
  }
}

/**
 * Verbraucht den Link, bevor das Passwort sich ändert: Das Passwort liegt außerhalb dieser Transaktion, und so setzt
 * ein Link es auch bei gleichzeitigen Versuchen nur einmal.
 */
export class ClaimPasswordResetLink {
  constructor(private readonly deps: { unitOfWork: UnitOfWork; clock: Clock }) {}

  async execute(input: { readonly token: PasswordResetToken }): Promise<{ readonly userId: UserId }> {
    return this.deps.unitOfWork.run(async ({ passwordResetLinks }) => {
      const now = this.deps.clock.now();
      const link = await passwordResetLinks.findByToken(input.token);
      if (link === null || inviteStatus(link, now) !== 'usable') {
        throw new PasswordResetLinkUnusableError();
      }
      await passwordResetLinks.save(redeemInvite(link, now));
      return { userId: link.userId };
    });
  }
}

/** Gibt den Link zurück, wenn das neue Passwort doch nicht gespeichert wurde. */
export class ReleasePasswordResetLink {
  constructor(private readonly deps: { unitOfWork: UnitOfWork }) {}

  async execute(input: { readonly token: PasswordResetToken }): Promise<void> {
    await this.deps.unitOfWork.run(async ({ passwordResetLinks }) => {
      const link = await passwordResetLinks.findByToken(input.token);
      if (link !== null) {
        await passwordResetLinks.save(releaseInvite(link));
      }
    });
  }
}

export function openPasswordResetLinks(links: readonly PasswordResetLink[], now: Date): readonly PasswordResetLink[] {
  return links.filter((link) => inviteStatus(link, now) === 'usable');
}

async function revokeOpenLinks(links: PasswordResetLinkRepository, userId: UserId, now: Date): Promise<void> {
  const open = openPasswordResetLinks(await links.findAll(), now).filter((link) => link.userId === userId);
  await Promise.all(open.map((link) => links.save(revokeInvite(link, now))));
}
