/** Zufall ist ein Port, damit Würfe in Tests wiederholbar sind. */
export interface RandomSource {
  /** Gleichverteilte Ganzzahl im geschlossenen Intervall [min, max]. */
  integerBetween(min: number, max: number): number;
}
