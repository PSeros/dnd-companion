import type { CharacterState } from '../character/characterState';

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

/** Ein Delta statt der Stufe, damit sich Spieler und Spielleitung nicht gegenseitig überschreiben; bleibt in 0–6. */
export function changeExhaustion(state: CharacterState, delta: number): CharacterState {
  const exhaustion = Math.min(EXHAUSTION_DEATH_LEVEL, Math.max(0, state.exhaustion + delta));
  return exhaustion === state.exhaustion ? state : { ...state, exhaustion };
}
