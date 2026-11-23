import type { Ability } from '../abilities/abilityScore';
import type { Edition } from '../campaign/edition';
import type { EffectChange } from '../effects/effectChange';
import type { Skill } from '../proficiency/skill';
import type { ScaledValue } from '../effects/scaledChange';
import type { WeaponCondition } from '../effects/weaponCondition';
import type { RechargeTrigger } from '../rest/resourcePool';
import type { CharacterClass } from './characterClass';
import type { ContentSource } from './contentSource';
import { type EntryMechanics, hasEntryMechanics, NO_ENTRY_MECHANICS } from './entryMechanics';
import { slugify } from './slug';
import type { SpellcastingClass } from './spell';

/**
 * Klassen- und Unterklassenmerkmale, Volks-/Speziesmerkmale, Talente und Hintergrundmerkmale – im Katalog
 * zusammen „Fähigkeiten“.
 */
export const FEATURE_KINDS = ['classFeature', 'subclassFeature', 'speciesTrait', 'feat', 'backgroundFeature'] as const;
export type FeatureKind = (typeof FEATURE_KINDS)[number];

/** Talentkategorien der Regelversion 2024; 2014 gibt es nur allgemeine Talente. */
export const FEAT_CATEGORIES = ['origin', 'general', 'fightingStyle', 'epicBoon'] as const;
export type FeatCategory = (typeof FEAT_CATEGORIES)[number];

export interface Feature {
  /** Global eindeutig: `${edition}:${slug}` (Homebrew: `homebrew:${slug}`) */
  readonly id: string;
  readonly slug: string;
  readonly source: ContentSource;
  readonly edition: Edition;
  readonly name: string;
  readonly kind: FeatureKind;
  /** Wem das Merkmal gehört, zur Anzeige: Klasse, Unterklasse, Volk oder Hintergrund (leer bei Talenten) */
  readonly origin: string;
  readonly characterClass: CharacterClass | null;
  /** Volk bzw. Spezies eines Volksmerkmals; bei Unterarten (2014: „Hochelf“) das übergeordnete Volk („Elf“) */
  readonly species: string | null;
  /** Klassenstufe, ab der das Merkmal gilt; null, wenn die Stufe keine Rolle spielt */
  readonly level: number | null;
  readonly featCategory: FeatCategory | null;
  readonly prerequisite: string | null;
  /** Talente: Attribute, von denen beim Aufstieg eins um 1 steigt („Halbtalente“); leer = keins */
  readonly abilityIncrease: readonly Ability[];
  /** Markdown */
  readonly description: string;
  /** Was das Merkmal zur Wahl stellt („Wähle einen Kampfstil“); null = nichts */
  readonly choice: FeatureChoice | null;
  /** Was es am Bogen ändert; leer = es wirkt nur als Text */
  readonly effects: readonly FeatureEffect[];
  /** Begrenzte Anwendungen; null = keine */
  readonly uses: FeatureUses | null;
  /** Ausgelöste und gewährte Wirkungen */
  readonly mechanics: EntryMechanics;
}

/** Wie viele Optionen ein Merkmal auf einer Stufe zulässt */
export type ChoiceCount =
  | { readonly kind: 'fixed'; readonly count: number }
  /** Spalte der Klassentabelle („Bekannte Anrufungen“) */
  | { readonly kind: 'column'; readonly column: string }
  /** [ab Stufe, Anzahl], aufsteigend */
  | { readonly kind: 'steps'; readonly steps: readonly (readonly [number, number])[] };

/** Woraus gewählt wird */
export type ChoiceSource =
  /** Merkmale mit dieser Herkunft („Kampfstil“, „Schauerliche Anrufung“); `names` schränkt auf einige ein */
  | { readonly kind: 'options'; readonly origin: string; readonly names: readonly string[] | null }
  /** Talente einer Kategorie (2024: Kampfstil-Talente) */
  | { readonly kind: 'feats'; readonly category: FeatCategory }
  /** Geübte Fertigkeiten, die Expertise bekommen */
  | { readonly kind: 'expertise' }
  /** Übung in Fertigkeiten: aus `from`, ohne Liste in jeder (Vielseitigkeit) */
  | { readonly kind: 'skills'; readonly from: readonly Skill[] | null }
  /** Übung im Rettungswurf des gewählten Attributs (Widerstandsfähig) */
  | { readonly kind: 'savingThrows'; readonly from: readonly Ability[] | null }
  | SpellsChoiceSource;

/**
 * Zauber aus einer Klassenliste (Eingeweihter der Magie): eine Liste aus `lists`, das Attribut aus `abilities` (null:
 * das der Liste), dann `cantrips` Zaubertricks und `spells` Zauber des Grades `spellLevel`. Das Merkmal gewährt die
 * gewählten: Zaubertricks beliebig oft, Zauber einmal je lange Rast ohne Platz.
 */
export interface SpellsChoiceSource {
  readonly kind: 'spells';
  readonly lists: readonly SpellcastingClass[];
  readonly abilities: readonly Ability[] | null;
  readonly cantrips: number;
  readonly spells: number;
  readonly spellLevel: number;
}

/** Expertise und Fertigkeitswahlen wählt man bei den Übungen; ihre Picks sind Fertigkeiten. */
export function choosesSkills(source: ChoiceSource): boolean {
  return source.kind === 'expertise' || source.kind === 'skills';
}

/** Optionen und Talente sind eigene Einträge, die der Charakter mit der Wahl besitzt. */
export function picksFeatures(source: ChoiceSource): boolean {
  return source.kind === 'options' || source.kind === 'feats';
}

export interface FeatureChoice {
  readonly source: ChoiceSource;
  readonly count: ChoiceCount;
  /** Mit jedem Stufenaufstieg darf eine Wahl gegen eine andere getauscht werden (Anrufungen). */
  readonly swappable: boolean;
}

/** Wovon eine Wirkung auf den Bogen abhängt: von der angelegten Rüstung */
export const ARMOR_CONDITIONS = ['wearingArmor', 'noArmor', 'noArmorNoShield', 'noHeavyArmor'] as const;
export type ArmorCondition = (typeof ARMOR_CONDITIONS)[number];

/** Werte, die mit der Stufe oder dem Übungsbonus wachsen (Zwergische Zähigkeit: +1 TP je Stufe) */
export const EFFECT_SCALINGS = ['classLevel', 'characterLevel', 'proficiencyBonus'] as const;
export type EffectScaling = (typeof EFFECT_SCALINGS)[number];

export type FeatureEffect =
  /**
   * Eine Änderung am Bogen, auf Wunsch nur mit passender Rüstung und mit der Stufe wachsend; `scale` setzt den Hauptwert
   * nach Stufenschritten oder Attributsmodifikator (Ungerüstete Bewegung, Aura des Schutzes).
   */
  | {
      readonly target: 'sheet';
      readonly change: EffectChange;
      readonly when: ArmorCondition | null;
      readonly per: EffectScaling | null;
      readonly scale?: ScaledValue;
    }
  /** Ein Bonus auf Angriff und Schaden mit passenden Waffen */
  | { readonly target: 'weapon'; readonly attack: number; readonly damage: number; readonly when: WeaponCondition }
  /** Stärkt die Tiergestalt (Zirkel des Mondes) */
  | { readonly target: 'wildShape'; readonly effect: WildShapeEffect }
  /** Erlaubt den Tiergefährten-Bund: Übungsbonus auf das Wesen, TP mindestens Klassenstufe × `hitPointsPerLevel` */
  | { readonly target: 'companion'; readonly effect: { readonly hitPointsPerLevel: number } };

/** Was ein Merkmal an der Tiergestalt ändert */
export type WildShapeEffect =
  /** Höchster HG = Druidenstufe ÷ `divisor` (abgerundet), mindestens `minimum` – sofern höher als die Tabelle */
  | { readonly kind: 'maxChallenge'; readonly divisor: number; readonly minimum: number }
  /** RK in Tiergestalt mindestens `base` + Attributsmodifikator */
  | { readonly kind: 'armorClass'; readonly base: number; readonly ability: Ability }
  /** Temporäre TP beim Verwandeln: Druidenstufe × `perLevel` statt × 1 (nur Regeln, die temporäre TP geben) */
  | { readonly kind: 'temporaryHitPoints'; readonly perLevel: number }
  /** Weitere Gestalten ohne Rücksicht auf Typ und HG (Elementare), die `cost` Anwendungen kosten */
  | { readonly kind: 'extraForms'; readonly names: readonly string[]; readonly cost: number }
  /** In Tiergestalt kommt auf Rettungswürfe mit `ability` der Modifikator von `bonusFrom` dazu. */
  | { readonly kind: 'savingThrowBonus'; readonly ability: Ability; readonly bonusFrom: Ability }
  /** Verwandelt einen Zauberplatz verbrauchen, um 1W`die` TP je Grad zurückzuerhalten (Kampf-Tiergestalt) */
  | { readonly kind: 'slotHealing'; readonly die: number };

/** Anwendungen: feste Zahl, so viele wie der Übungsbonus oder ein Attributsmodifikator plus Bonus */
export type FeatureUsesCount =
  | { readonly kind: 'fixed'; readonly count: number }
  | { readonly kind: 'proficiencyBonus' }
  | { readonly kind: 'abilityModifier'; readonly ability: Ability; readonly bonus: number; readonly minimum: number };

export interface FeatureUses {
  readonly count: FeatureUsesCount;
  readonly recharge: RechargeTrigger;
}

type MechanicsFields = Pick<Feature, 'choice' | 'effects' | 'uses' | 'mechanics'>;

/** Ein Merkmal ohne Mechanik: keine Wahl, keine Wirkung, keine Anwendungen */
export const NO_MECHANICS: MechanicsFields = { choice: null, effects: [], uses: null, mechanics: NO_ENTRY_MECHANICS };

/** Hat das Merkmal etwas, das die App rechnet oder abfragt? */
export function hasMechanics(feature: MechanicsFields): boolean {
  return (
    feature.choice !== null ||
    feature.effects.length > 0 ||
    feature.uses !== null ||
    hasEntryMechanics(feature.mechanics)
  );
}

/** Talente heißen eindeutig; alle anderen Merkmale werden über ihre Herkunft eindeutig („zwerg-dunkelsicht“). */
export function featureSlug(feature: Pick<Feature, 'kind' | 'origin' | 'name'>): string {
  return slugify(feature.kind === 'feat' ? feature.name : `${feature.origin} ${feature.name}`);
}

/**
 * Ersetzt ein Paket nur den Text eines SRD-Merkmals gleicher Kennung, behält es dessen Wahl, Wirkung und Anwendungen –
 * solange das Paket keine eigene Mechanik angibt.
 */
export function keepingMechanics(base: readonly Feature[], combined: readonly Feature[]): Feature[] {
  const keyOf = (feature: Feature) => `${feature.edition}:${feature.slug}`;
  const originals = new Map(base.filter(hasMechanics).map((feature) => [keyOf(feature), feature]));
  return combined.map((feature) => {
    const original = originals.get(keyOf(feature));
    return original === undefined || hasMechanics(feature)
      ? feature
      : {
          ...feature,
          choice: original.choice,
          effects: original.effects,
          uses: original.uses,
          mechanics: original.mechanics,
        };
  });
}
