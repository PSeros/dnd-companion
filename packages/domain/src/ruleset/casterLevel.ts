import type { SpellcastingClassLevel, SpellcastingProgression } from '../spellcasting/spellcastingProgression';

export interface CasterLevelRules {
  /** Zauberwirkerstufe nach der eigenen Klassentabelle; 0 = die Klasse kann auf dieser Stufe noch nicht zaubern. */
  readonly ownTableLevel: (caster: SpellcastingClassLevel) => number;
  /** Rundung des Halb-/Drittelanteils bei Klassenkombinationen */
  readonly roundShare: (share: number) => number;
}

const SHARE_DIVISOR: Readonly<Record<Exclude<SpellcastingProgression, 'pact'>, number>> = {
  full: 1,
  half: 2,
  third: 3,
};

/**
 * Zauberwirkerstufe für die Zauberplatz-Tabelle. Paktmagie zählt nicht mit (eigener Pool). Zaubert nur eine
 * Klasse, gilt deren eigene Tabelle, sonst die Regel für Klassenkombinationen (Anteil pro Klasse gerundet).
 */
export function casterLevelFor(classes: readonly SpellcastingClassLevel[], rules: CasterLevelRules): number {
  const casters = classes.filter((caster) => caster.progression !== 'pact' && rules.ownTableLevel(caster) > 0);
  const [onlyCaster] = casters;
  if (casters.length <= 1) {
    return onlyCaster === undefined ? 0 : rules.ownTableLevel(onlyCaster);
  }
  return casters.reduce((sum, caster) => sum + rules.roundShare(caster.level / divisorOf(caster.progression)), 0);
}

function divisorOf(progression: SpellcastingProgression): number {
  return progression === 'pact' ? Number.POSITIVE_INFINITY : SHARE_DIVISOR[progression];
}

/** Drittelzauberer erhalten ihr Zauberwirken mit der Unterklasse auf Stufe 3. */
export function thirdCasterOwnTableLevel(level: number): number {
  return level < 3 ? 0 : Math.ceil(level / 3);
}
