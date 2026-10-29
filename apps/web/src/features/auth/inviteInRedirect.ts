const INVITE_PATH = /^\/invite\/([^/?#]+)$/;

/** Der Einladungslink führt über `?next=/invite/<token>` zur Registrierung; dort zählt er als Einladung. */
export function inviteInRedirect(next: unknown): string | null {
  if (typeof next !== 'string') {
    return null;
  }
  return INVITE_PATH.exec(next)?.[1] ?? null;
}
