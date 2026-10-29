import type { Ability, AbilityScores } from '../abilities/abilityScore';
import type { Background } from '../compendium/background';
import type { ClassDescription } from '../compendium/classDescription';
import type { Species } from '../compendium/species';
import type { Skill } from '../proficiency/skill';
import { type AbilityScoreMethod, BASE_ABILITY_SCORES } from './abilityScoreGeneration';

/** Was der Charakterbau von einer Klasse braucht – Kompendium-Einträge wie eigene Klassen im freien Modus */
export type BuildClass = Pick<ClassDescription, 'name' | 'hitDie' | 'savingThrows' | 'skillChoice' | 'spellcasting'>;
export type BuildSpecies = Pick<Species, 'name' | 'sizes' | 'speed' | 'abilityScoreIncrease'>;
export type BuildBackground = Pick<Background, 'name' | 'skillProficiencies' | 'abilityScores' | 'feat'>;

/**
 * Ein Eintrag aus dem Kompendium per Kennung oder ein eigener (freier Modus, z. B. für Homebrew-Völker). Der Name
 * steht dabei, damit Listen ohne Kompendium auskommen und der Charakter lesbar bleibt, falls ein Paket verschwindet.
 */
export type BuildChoice<T> =
  | { readonly source: 'compendium'; readonly id: string; readonly name: string }
  | { readonly source: 'custom'; readonly entry: T };

export interface ClassLevels {
  readonly characterClass: BuildChoice<BuildClass>;
  readonly level: number;
  /** Name der Unterklasse, sobald sie gewählt ist */
  readonly subclass: string | null;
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
};

/** Anzeigename einer Wahl, ob aus dem Kompendium oder eigen */
export function choiceName<T extends { readonly name: string }>(choice: BuildChoice<T>): string {
  return choice.source === 'compendium' ? choice.name : choice.entry.name;
}
