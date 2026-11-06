const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

/** `validForDays` null = läuft nie ab */
export function inviteExpiry(now: Date, validForDays: number | null): Date | null {
  return validForDays === null ? null : new Date(now.getTime() + validForDays * MILLISECONDS_PER_DAY);
}
