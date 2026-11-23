import type { Ability, AbilityScores } from '../abilities/abilityScore';
import type { ArmorClassFormula } from '../armor/armorClassFormula';
import type { WornArmor } from '../armor/wornArmor';
import type { HitDie } from '../character/hitDice';
import type { ArmorCondition } from '../compendium/feature';
import type { WeaponCondition } from '../effects/weaponCondition';
import type { EffectChange, NumericStat } from '../effects/effectChange';
import type { ProficiencyLevel } from '../proficiency/proficiencyLevel';
import type { Skill } from '../proficiency/skill';
import type { Recharge } from '../rest/resourcePool';
import type { SpellcastingProgression } from '../spellcasting/spellcastingProgression';

export interface CharacterClassLevel {
  /** Anzeigename, z. B. „Kleriker“ */
  readonly name: string;
  readonly level: number;
  readonly hitDie: HitDie;
  readonly spellcasting?: {
    readonly ability: Ability;
    readonly progression: SpellcastingProgression;
  };
}

/** Dauerhafte Änderung durch ein Merkmal, Talent oder einen ausgerüsteten Gegenstand */
export interface SheetFeature {
  readonly name: string;
  readonly changes: readonly EffectChange[];
  /** Nur mit passender Rüstung (Verteidigung, Ungerüstete Verteidigung); fehlt = immer */
  readonly when?: ArmorCondition;
}

/** Bonus auf Angriff und Schaden mit passenden Waffen (Bogenschießen, Duellieren) */
export interface WeaponEffect {
  readonly name: string;
  readonly attack: number;
  readonly damage: number;
  readonly when: WeaponCondition;
}

/** Eine feste Anzahl oder ein Attributsmodifikator plus Bonus – der steht erst mit dem fertigen Bogen fest. */
export type ResourceMaximum = number | { readonly ability: Ability; readonly bonus: number; readonly minimum: number };

export interface FeatureResource {
  readonly id: string;
  readonly name: string;
  readonly maximum: ResourceMaximum;
  readonly recharges: readonly Recharge[];
}

/** Zaubern ohne Klasse: ein Talent wie Eingeweihter der Magie mit eigenem Attribut */
export interface SpellSource {
  readonly name: string;
  readonly ability: Ability;
}

/**
 * Der aufgelöste Aufbau eines Charakters: Alle Verweise auf Kompendium-Inhalte (Volk, Klasse, Rüstung …)
 * sind bereits in Zahlen und Änderungen übersetzt. So bleibt die Berechnung rein und unabhängig vom Kompendium.
 */
export interface SheetInput {
  /** Attributswerte inklusive Erhöhungen durch Volk/Hintergrund und Stufenaufstiege */
  readonly abilityScores: AbilityScores;
  readonly classes: readonly CharacterClassLevel[];
  readonly savingThrowProficiencies: readonly Ability[];
  readonly skillProficiencies: Readonly<Partial<Record<Skill, ProficiencyLevel>>>;
  /** Bewegungsrate in Metern */
  readonly baseSpeed: number;
  /** Summe der Trefferpunkte aus den Stufen ohne Konstitutionsmodifikator */
  readonly hitPointBase: number;
  /** Mögliche Rüstungsklassen aus Rüstung und Merkmalen; leer = ungerüstet */
  readonly armorClassFormulas: readonly ArmorClassFormula[];
  /** Was getragen wird; davon hängen Wirkungen wie Verteidigung ab */
  readonly armor: WornArmor;
  readonly features: readonly SheetFeature[];
  readonly weaponEffects: readonly WeaponEffect[];
  readonly resources: readonly FeatureResource[];
  /** SG und Angriff für Zauber aus Talenten; fehlt = keine */
  readonly spellSources?: readonly SpellSource[];
  /** Manuell gesetzte Werte haben das letzte Wort (z. B. für Homebrew). */
  readonly overrides: Readonly<Partial<Record<NumericStat, number>>>;
}
