export type InviteStatus = 'usable' | 'expired' | 'exhausted' | 'revoked';

/** Was jede Einladung über ihre Nutzbarkeit weiß, egal wozu sie einlädt. */
export interface InviteUsage {
  /** null = läuft nie ab */
  readonly expiresAt: Date | null;
  /** null = beliebig oft nutzbar */
  readonly maxUses: number | null;
  readonly uses: number;
  readonly revokedAt: Date | null;
}

export class InvalidInviteError extends Error {
  constructor(reason: string) {
    super(`Ungültige Einladung: ${reason}`);
    this.name = 'InvalidInviteError';
  }
}

export class InviteNotUsableError extends Error {
  constructor(readonly status: Exclude<InviteStatus, 'usable'>) {
    super(`Einladung ist nicht nutzbar: ${status}`);
    this.name = 'InviteNotUsableError';
  }
}

export function assertValidInviteLimits(input: {
  readonly createdAt: Date;
  readonly expiresAt: Date | null;
  readonly maxUses: number | null;
}): void {
  if (input.maxUses !== null && (!Number.isInteger(input.maxUses) || input.maxUses < 1)) {
    throw new InvalidInviteError('maxUses muss eine positive ganze Zahl sein');
  }
  if (input.expiresAt !== null && input.expiresAt <= input.createdAt) {
    throw new InvalidInviteError('Ablaufdatum muss nach der Erstellung liegen');
  }
}

export function inviteStatus(invite: InviteUsage, now: Date): InviteStatus {
  if (invite.revokedAt !== null) {
    return 'revoked';
  }
  if (invite.expiresAt !== null && now >= invite.expiresAt) {
    return 'expired';
  }
  if (invite.maxUses !== null && invite.uses >= invite.maxUses) {
    return 'exhausted';
  }
  return 'usable';
}

export function redeemInvite<T extends InviteUsage>(invite: T, now: Date): T {
  const status = inviteStatus(invite, now);
  if (status !== 'usable') {
    throw new InviteNotUsableError(status);
  }
  return { ...invite, uses: invite.uses + 1 };
}

/** Gibt eine Nutzung zurück, wenn das Einlösen danach doch scheitert. */
export function releaseInvite<T extends InviteUsage>(invite: T): T {
  return { ...invite, uses: Math.max(0, invite.uses - 1) };
}

export function revokeInvite<T extends InviteUsage>(invite: T, now: Date): T {
  return { ...invite, revokedAt: invite.revokedAt ?? now };
}
