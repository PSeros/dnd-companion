/** Mit sechs Erschöpfungsstufen stirbt eine Kreatur – in beiden Regelversionen. */
export const EXHAUSTION_DEATH_LEVEL = 6;

export class InvalidExhaustionLevelError extends Error {
  constructor(level: number) {
    super(`Erschöpfungsstufe muss eine ganze Zahl zwischen 0 und ${EXHAUSTION_DEATH_LEVEL} sein: ${level}`);
    this.name = 'InvalidExhaustionLevelError';
  }
}

export function assertValidExhaustionLevel(level: number): void {
  if (!Number.isInteger(level) || level < 0 || level > EXHAUSTION_DEATH_LEVEL) {
    throw new InvalidExhaustionLevelError(level);
  }
}
