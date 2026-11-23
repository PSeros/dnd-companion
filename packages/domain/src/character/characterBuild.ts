import type { Ability, AbilityScores } from '../abilities/abilityScore';
import type { Background } from '../compendium/background';
import type { ClassDescription } from '../compendium/classDescription';
import type { Feature } from '../compendium/feature';
import type { Species } from '../compendium/species';
import type { EffectChange } from '../effects/effectChange';
import type { Skill } from '../proficiency/skill';
import { type AbilityScoreMethod, BASE_ABILITY_SCORES } from './abilityScoreGeneration';

/** Was der Charakterbau von einer Klasse braucht – Kompendium-Einträge wie eigene Klassen im freien Modus */
export type BuildClass = Pick<ClassDescription, 'name' | 'hitDie' | 'savingThrows' | 'skillChoice' | 'spellcasting'>;
export type BuildSpecies = Pick<Species, 'name' | 'sizes' | 'speed' | 'abilityScoreIncrease'>;
export type BuildBackground = Pick<Background, 'name' | 'skillProficiencies' | 'abilityScores' | 'feat'>;

/** Die Kompendium-Einträge einer Regelversion, aus denen gewählt wird – samt Merkmalen für Wahl und Wirkung */
export interface BuildCatalog {
  readonly classes: readonly ClassDescription[];
  readonly species: readonly Species[];
  readonly backgrounds: readonly Background[];
  readonly features: readonly Feature[];
}

/**
 * Ein Eintrag aus dem Kompendium per Kennung oder ein eigener (freier Modus, z. B. für Homebrew-Völker). Der Name
 * steht dabei, damit Listen ohne Kompendium auskommen und der Charakter lesbar bleibt, falls ein Paket verschwindet.
 */
export type BuildChoice<T> =
  | { readonly source: 'compendium'; readonly id: string; readonly name: string }
  | { readonly source: 'custom'; readonly entry: T };

/** Das Talent eines Stufenaufstiegs; die Attributswerterhöhung ist eines davon. */
export type LevelFeat =
  /** Ein gewähltes Attribut steigt um 2, zwei gewählte um je 1. */
  | { readonly kind: 'abilityScoreImprovement'; readonly abilities: readonly Ability[] }
  /** Ein Talent aus dem Kompendium, auf Wunsch mit +1 auf ein Attribut (wie bei den meisten Talenten 2024) */
  | { readonly kind: 'feat'; readonly id: string; readonly name: string; readonly ability: Ability | null };

/** Was bei einem Stufenaufstieg in einer Klasse entschieden wurde */
export interface ClassLevelUp {
  /** Die damit erreichte Klassenstufe */
  readonly level: number;
  /** Gewürfelte Trefferpunkte ohne Konstitution; null = fester Wert */
  readonly hitPointRoll: number | null;
  readonly feat: LevelFeat | null;
  /** Fertigkeiten aus der Übung einer weiteren Klasse (Barde, Schurke, Waldläufer) */
  readonly skills: readonly Skill[];
}

/** Eine gewählte Option, ein Talent oder (bei Expertise) eine Fertigkeit; der Name hält, falls der Eintrag fehlt. */
export interface ChoicePick {
  readonly id: string;
  readonly name: string;
  /** Bei gewählten Zaubern der Grad: So zählt die Wahl Zaubertricks und Zauber ohne Kompendium. */
  readonly level?: number;
}

/** Was zu einem Merkmal mit Wahl gewählt ist (Kampfstil: Verteidigung) */
export interface FeatureSelection {
  /** Kennung des Merkmals, das die Wahl stellt */
  readonly featureId: string;
  readonly picks: readonly ChoicePick[];
}

/** Eine eigene, dauerhafte Änderung am Bogen für das, was die App nicht selbst rechnet */
export interface CustomAdjustment {
  readonly id: string;
  /** Woher sie stammt („Segen der Spielleitung“) */
  readonly name: string;
  readonly change: EffectChange;
}

export interface ClassLevels {
  readonly characterClass: BuildChoice<BuildClass>;
  readonly level: number;
  /** Name der Unterklasse, sobald sie gewählt ist */
  readonly subclass: string | null;
  /** Die Stufenaufstiege in dieser Klasse; die erste Stufe des Charakters kommt aus dem Wizard und fehlt hier. */
  readonly levelUps: readonly ClassLevelUp[];
}

/**
 * Der Aufbau eines Charakters: seine Entscheidungen, nicht deren Folgen. Werte wie Trefferpunkte oder
 * Rettungswürfe werden daraus berechnet (`resolveBuild`, `sheetInputOf`).
 */
export interface CharacterBuild {
  readonly species: BuildChoice<BuildSpecies> | null;
  /** Unterart eines Volkes aus dem Kompendium (2014: Hochelf) */
  readonly subspecies: { readonly id: string; readonly name: string } | null;
  readonly classes: readonly ClassLevels[];
  readonly background: BuildChoice<BuildBackground> | null;
  readonly abilityScoreMethod: AbilityScoreMethod;
  /** Grundwerte vor allen Erhöhungen */
  readonly baseAbilityScores: AbilityScores;
  /** Frei wählbare Erhöhungen des Volkes (2014, z. B. Halbelf): jedes gewählte Attribut einmal */
  readonly speciesIncreases: readonly Ability[];
  /**
   * Optionale Regel „Herkunft anpassen“: Die festen Erhöhungen von Volk und Unterart liegen auf selbst gewählten
   * Attributen – gleiche Beträge, jedes Attribut höchstens einmal. null = wie beim Volk angegeben.
   */
  readonly reassignedSpeciesIncreases: Readonly<Partial<Record<Ability, number>>> | null;
  /** Erhöhungen des Hintergrunds (2024): +2 und +1 oder dreimal +1 */
  readonly backgroundIncreases: Readonly<Partial<Record<Ability, number>>>;
  /** Aus der Auswahl der Klasse gewählte Fertigkeiten */
  readonly classSkills: readonly Skill[];
  /** Weitere Fertigkeiten, etwa aus Volksmerkmalen oder Talenten, die die App noch nicht selbst ableitet */
  readonly extraSkills: readonly Skill[];
  /** Was zu Merkmalen mit Wahl gewählt ist (Kampfstil, Anrufungen, Expertise …) */
  readonly featureChoices: readonly FeatureSelection[];
  readonly adjustments: readonly CustomAdjustment[];
}

export const EMPTY_BUILD: CharacterBuild = {
  species: null,
  subspecies: null,
  classes: [],
  background: null,
  abilityScoreMethod: 'pointBuy',
  baseAbilityScores: BASE_ABILITY_SCORES,
  speciesIncreases: [],
  reassignedSpeciesIncreases: null,
  backgroundIncreases: {},
  classSkills: [],
  extraSkills: [],
  featureChoices: [],
  adjustments: [],
};

/** Anzeigename einer Wahl, ob aus dem Kompendium oder eigen */
export function choiceName<T extends { readonly name: string }>(choice: BuildChoice<T>): string {
  return choice.source === 'compendium' ? choice.name : choice.entry.name;
}
