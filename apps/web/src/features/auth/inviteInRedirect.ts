import { asInviteToken, type InviteToken } from '@dnd/domain';

const INVITE_PATH = /^\/invite\/([^/?#]+)$/;

/** Der Einladungslink führt über `?next=/invite/<token>` zur Registrierung; dort zählt er als Einladung. */
export function inviteInRedirect(next: unknown): string | null {
  if (typeof next !== 'string') {
    return null;
  }
  return INVITE_PATH.exec(next)?.[1] ?? null;
}

/** Der Registrierungslink führt über `?invite=<token>` zur Registrierung. */
export function registrationInviteToken(invite: unknown): InviteToken | null {
  return typeof invite === 'string' && invite !== '' ? asInviteToken(invite) : null;
}
