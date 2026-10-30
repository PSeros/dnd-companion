export const MIN_CHARACTER_LEVEL = 1;
export const MAX_CHARACTER_LEVEL = 20;

export class InvalidCharacterLevelError extends Error {
  constructor(level: number) {
    super(
      `Charakterstufe muss eine ganze Zahl zwischen ${MIN_CHARACTER_LEVEL} und ${MAX_CHARACTER_LEVEL} sein: ${level}`,
    );
    this.name = 'InvalidCharacterLevelError';
  }
}

export function assertValidCharacterLevel(level: number): void {
  if (!Number.isInteger(level) || level < MIN_CHARACTER_LEVEL || level > MAX_CHARACTER_LEVEL) {
    throw new InvalidCharacterLevelError(level);
  }
}

/** Die Charakterstufe ist die Summe der Klassenstufen. */
export function characterLevelOf(build: { readonly classes: readonly { readonly level: number }[] }): number {
  return build.classes.reduce((sum, { level }) => sum + level, 0);
}
