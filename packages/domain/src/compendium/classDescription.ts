import type { Ability } from '../abilities/abilityScore';
import type { Edition } from '../campaign/edition';
import type { HitDie } from '../character/hitDice';
import type { Skill } from '../proficiency/skill';
import type { SpellcastingProgression } from '../spellcasting/spellcastingProgression';
import type { CharacterClass } from './characterClass';
import type { ClassResource } from './classResource';
import type { ContentSource } from './contentSource';
import type { Feature } from './feature';

/** „Wähle zwei aus …“: wie viele Fertigkeiten aus welchen */
export interface SkillChoice {
  readonly count: number;
  /** Alle Fertigkeiten, wenn die Wahl frei ist (Barde) */
  readonly options: readonly Skill[];
}

/** Die Klassentabelle mit einer Zeile pro Klassenstufe (1–20) */
export interface ClassTable {
  /** Spaltenköpfe nach der Stufe, z. B. „Übungsbonus“, „Merkmale“, „Kampfrausch-Anzahl“ */
  readonly columns: readonly string[];
  readonly rows: readonly (readonly string[])[];
}

export interface ClassSpellcasting {
  readonly ability: Ability;
  readonly progression: SpellcastingProgression;
}

/**
 * Woher die Zauber einer Klasse kommen: eine feste Liste bekannter Zauber (Barde 2014), täglich aus der ganzen
 * Klassenliste vorbereitet (Kleriker) oder aus dem eigenen Zauberbuch vorbereitet (Magier).
 */
export const SPELL_PREPARATION_MODES = ['known', 'prepared', 'spellbook'] as const;
export type SpellPreparationMode = (typeof SPELL_PREPARATION_MODES)[number];

export type SpellCount =
  /** „Bekannte Zauber“ bzw. „Vorbereitete Zauber“ der Klassentabelle */
  | { readonly kind: 'column'; readonly column: string }
  /** 2014: Stufe (beim Paladin die halbe) plus Attributsmodifikator, mindestens 1 */
  | { readonly kind: 'levelPlusModifier'; readonly divisor: number };

/**
 * Was eine Klassenstufe an Talent bringt: die Attributswerterhöhung (die selbst ein Talent ist oder ein anderes
 * ersetzt) oder 2024 auf Stufe 19 die epische Gabe.
 */
export const FEAT_GRANTS = ['abilityScoreImprovement', 'epicBoon'] as const;
export type FeatGrant = (typeof FEAT_GRANTS)[number];

export interface FeatLevel {
  readonly level: number;
  readonly grant: FeatGrant;
}

export interface SpellPreparation {
  readonly mode: SpellPreparationMode;
  readonly spells: SpellCount;
  /** Spalte mit der Anzahl der Zaubertricks; null = die Klasse lernt keine */
  readonly cantripsColumn: string | null;
}

/**
 * Eine Klasse mit den Werten, die der Charakterbau braucht. Ihre Merkmale und Unterklassen sind eigene Fähigkeiten
 * (`Feature`), die über Klasse und Regelversion zugeordnet werden.
 */
export interface ClassDescription {
  /** Global eindeutig: `${edition}:${slug}` */
  readonly id: string;
  readonly slug: string;
  readonly source: ContentSource;
  readonly edition: Edition;
  readonly key: CharacterClass;
  readonly name: string;
  readonly hitDie: HitDie;
  /** 2014 aus den Voraussetzungen für Klassenkombinationen */
  readonly primaryAbilities: readonly Ability[];
  readonly savingThrows: readonly Ability[];
  readonly skillChoice: SkillChoice;
  /** Texte wie im Regelwerk („Leichte Rüstung, Schilde“); null = keine */
  readonly armorTraining: string | null;
  readonly weaponProficiencies: string;
  readonly toolProficiencies: string | null;
  /** Markdown */
  readonly startingEquipment: string;
  readonly spellcasting: ClassSpellcasting | null;
  /** null bei Klassen ohne Zauberwirken */
  readonly spellPreparation: SpellPreparation | null;
  /** Merkmale mit begrenzten Anwendungen */
  readonly resources: readonly ClassResource[];
  /** Stufe, auf der die Unterklasse hinzukommt (2014: Kleriker 1, Druide 2 …; 2024 immer 3) */
  readonly subclassLevel: number;
  /** Klassenstufen, die ein Talent bringen (aus der Merkmalspalte der Klassentabelle) */
  readonly featLevels: readonly FeatLevel[];
  readonly table: ClassTable;
}

/**
 * Der Zahlenwert einer Spalte auf einer Klassenstufe: „−“ heißt 0, „Unbegrenzt“ und fehlende Spalten null.
 */
export function classTableValue(table: ClassTable, column: string, level: number): number | null {
  const index = table.columns.indexOf(column);
  const cell = table.rows[level - 1]?.[index];
  if (index === -1 || cell === undefined) {
    return null;
  }
  if (/^[−–—-]$/.test(cell.trim())) {
    return 0;
  }
  const digits = /\d+/.exec(cell);
  return digits === null ? null : Number(digits[0]);
}

type ClassOwner = Pick<ClassDescription, 'key' | 'name' | 'edition'>;

/** Die Merkmale der Klasse selbst nach Stufe – ohne Optionen wie Anrufungen und ohne Unterklassen */
export function classFeaturesOf(features: readonly Feature[], owner: ClassOwner): Feature[] {
  return ownedBy(features, owner, 'classFeature')
    .filter((feature) => feature.origin === owner.name)
    .sort((a, b) => (a.level ?? 0) - (b.level ?? 0));
}

/** Unterklassen und Optionslisten („Schauerliche Anrufung“) einer Klasse, alphabetisch */
export function classGroupsOf(
  features: readonly Feature[],
  owner: ClassOwner,
): { readonly subclasses: readonly string[]; readonly optionLists: readonly string[] } {
  const options = ownedBy(features, owner, 'classFeature').filter((feature) => feature.origin !== owner.name);
  return { subclasses: originsOf(ownedBy(features, owner, 'subclassFeature')), optionLists: originsOf(options) };
}

function ownedBy(features: readonly Feature[], owner: ClassOwner, kind: Feature['kind']): Feature[] {
  return features.filter(
    (feature) => feature.kind === kind && feature.characterClass === owner.key && feature.edition === owner.edition,
  );
}

function originsOf(features: readonly Feature[]): string[] {
  return [...new Set(features.map((feature) => feature.origin))].sort((a, b) => a.localeCompare(b, 'de'));
}
