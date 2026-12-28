import type { Ability } from '../abilities/abilityScore';
import type { HitDicePool } from '../character/hitDice';
import type { DamageDefenses, DamageType } from '../combat/damage';
import type { HitPoints } from '../combat/hitPoints';
import type { EffectCondition } from '../effects/effect';
import type { CreatureThreat } from '../effects/d20Scope';
import type { HealingBonus, Sense, SpecialMovementMode } from '../effects/effectChange';
import type { WeaponCondition } from '../effects/weaponCondition';
import type { ProficiencyLevel } from '../proficiency/proficiencyLevel';
import type { Skill } from '../proficiency/skill';
import type { ResourcePool } from '../rest/resourcePool';
import type { D20Adjustment } from './d20Adjustment';
import type { WeaponEffect } from './sheetInput';

export interface AbilityValue {
  readonly score: number;
  readonly modifier: number;
}

/** Gesamtmodifikator einer W20-Prüfung plus das, was Effekte zusätzlich daran ändern */
export interface D20Value extends Omit<D20Adjustment, 'bonus'> {
  readonly modifier: number;
  readonly proficiency: ProficiencyLevel;
  /** Ein W20 darunter zählt als dieser Wert (Verlässliches Talent); null = keiner */
  readonly minimumRoll: number | null;
}

export interface SkillValue extends D20Value {
  readonly ability: Ability;
  /** Passiver Wert: 10 + Modifikator, ±5 bei Vorteil/Nachteil */
  readonly passive: number;
}

export interface SpellcastingValue {
  readonly className: string;
  readonly ability: Ability;
  readonly saveDc: number;
  readonly attackBonus: number;
}

/** Was Merkmale an den Heilzaubern des Wirkenden ändern */
export interface SpellHealing {
  readonly bonuses: readonly HealingBonus[];
  /** Jeder Heilwürfel zählt mit seiner höchsten Zahl (Höchste Heilung). */
  readonly maximized: boolean;
}

export type OtherSpeeds = Readonly<Partial<Record<SpecialMovementMode, number>>>;

/** Dunkelsicht, Blindsicht … in Metern; nur was ein Merkmal oder eine Wirkung gibt */
export type Senses = Readonly<Partial<Record<Sense, number>>>;

export interface ExtraWeaponDamage {
  readonly dice: string;
  readonly type: DamageType | null;
  /** Nur bei passenden Waffen (Verbessertes Göttliches Niederstrecken: Nahkampf); fehlt = jede */
  readonly when?: WeaponCondition;
  /** Nur gegen diese Kreaturen (Drachentöter): ein Hinweis am Angriff */
  readonly against?: CreatureThreat;
  /** Nur bei einer natürlichen 20: ein Hinweis am Angriff */
  readonly onNatural20?: true;
}

export interface ResourceValue {
  readonly pool: ResourcePool;
  readonly used: number;
  readonly remaining: number;
}

/** Werte auf der Charakterkarte, die eine aktive Wirkung verändern kann */
export const AFFECTED_VALUES = [
  'armorClass',
  'initiative',
  'speed',
  'hitPointMaximum',
  'passivePerception',
  'spellSaveDc',
  'spellAttack',
] as const;
export type AffectedValue = (typeof AFFECTED_VALUES)[number];

/** Der berechnete Charakterbogen – alles, was die Oberfläche anzeigt */
export interface DerivedSheet {
  readonly level: number;
  readonly proficiencyBonus: number;
  readonly abilities: Readonly<Record<Ability, AbilityValue>>;
  readonly savingThrows: Readonly<Record<Ability, D20Value>>;
  readonly skills: Readonly<Record<Skill, SkillValue>>;
  readonly initiative: D20Value;
  /** Was Effekte an allen Angriffswürfen ändern; die Waffe kommt erst beim Angriff dazu */
  readonly attackRolls: D20Adjustment;
  readonly armorClass: number;
  readonly speed: number;
  /** Fliegen, Klettern, Schwimmen, Graben in Metern; nur was eine Wirkung gibt */
  readonly otherSpeeds: OtherSpeeds;
  readonly senses: Senses;
  readonly hitPoints: HitPoints;
  readonly hitDice: readonly HitDicePool[];
  readonly casterLevel: number;
  readonly spellcasting: readonly SpellcastingValue[];
  /** Was zu den eigenen Heilzaubern dazukommt; der Dialog rechnet es in den Würfelvorschlag */
  readonly spellHealing: SpellHealing;
  /** Zauberplätze, Paktplätze und Merkmal-Ressourcen */
  readonly resources: readonly ResourceValue[];
  /** Für die Waffenangriffe im Inventar */
  readonly weaponEffects: readonly WeaponEffect[];
  /** Kommt bei jedem Waffentreffer dazu; ohne Schadensart zählt die der Waffe */
  readonly extraWeaponDamage: readonly ExtraWeaponDamage[];
  readonly defenses: DamageDefenses;
  /** Zustände, die nicht wirken, auch wenn sie gesetzt sind */
  readonly conditionImmunities: readonly EffectCondition[];
  /** Waffenangriffe treffen ab diesem W20-Ergebnis kritisch */
  readonly criticalRange: number;
  readonly conditions: readonly EffectCondition[];
  readonly exhaustion: number;
  readonly dead: boolean;
  /** Was aktive Wirkungen gerade verändern; die Karte zeigt es golden. */
  readonly affectedValues: readonly AffectedValue[];
}
