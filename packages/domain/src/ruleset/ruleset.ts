import type { Edition } from '../campaign/edition';
import type { CharacterState } from '../character/characterState';
import type { EffectCondition } from '../effects/effect';
import type { EffectChange } from '../effects/effectChange';
import type { SpellcastingClassLevel } from '../spellcasting/spellcastingProgression';
import type { WildShapeForm, WildShapeLimits } from '../wildShape/wildShapeLimits';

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
  /** null, solange die Druidenstufe Tiergestalt noch nicht kennt */
  wildShapeLimits(druidLevel: number): WildShapeLimits | null;
  /** Was die Verwandlung an den Trefferpunkten ändert – 2014 die des Tiers, 2024 temporäre TP */
  wildShapeState(
    state: CharacterState,
    context: { readonly form: WildShapeForm; readonly temporaryHitPoints: number },
  ): CharacterState;
}
