/** Das öffentliche Profil (Markdown): Aussehen, Auftreten, Eigenheiten – es sieht die ganze Gruppe. */
export const MAX_PROFILE_LENGTH = 4000;

export class InvalidCharacterProfileError extends Error {
  constructor() {
    super(`Das Profil ist länger als ${MAX_PROFILE_LENGTH} Zeichen`);
    this.name = 'InvalidCharacterProfileError';
  }
}

/** Leerraum am Rand fällt weg. */
export function characterProfile(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length > MAX_PROFILE_LENGTH) {
    throw new InvalidCharacterProfileError();
  }
  return trimmed;
}
