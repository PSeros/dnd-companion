import type { Edition } from '../campaign/edition';
import type { EffectCondition } from '../effects/effect';
import type { EffectChange } from '../effects/effectChange';
import type { SpellcastingClassLevel } from '../spellcasting/spellcastingProgression';

/**
 * Alle Regeln, die sich zwischen 2014 und 2024 unterscheiden. Die Fallunterscheidung nach Regelversion
 * passiert genau einmal in `rulesetFor`; der Rest des Codes fragt nur das Ruleset.
 */
export interface Ruleset {
  readonly edition: Edition;
  /** Zauberwirkerstufe für die Zauberplätze (ohne Paktmagie) */
  casterLevel(classes: readonly SpellcastingClassLevel[]): number;
  hitDiceRegainedOnLongRest(totalHitDice: number): number;
  concentrationSaveDc(damage: number): number;
  exhaustionChanges(level: number): readonly EffectChange[];
  conditionChanges(condition: EffectCondition): readonly EffectChange[];
}
