export class MissingValueError extends Error {
  constructor(what: string) {
    super(`${what} nicht im SRD-Text gefunden – hat sich die Quelle geändert?`);
    this.name = 'MissingValueError';
  }
}

/** Werte, ohne die ein Eintrag unbrauchbar wäre, brechen die Erzeugung laut ab statt still zu fehlen. */
export function required<T>(value: T | null | undefined, what: string): T {
  if (value === null || value === undefined) {
    throw new MissingValueError(what);
  }
  return value;
}
