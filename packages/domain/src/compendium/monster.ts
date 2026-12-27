import type { Ability, AbilityScores } from '../abilities/abilityScore';
import type { Edition } from '../campaign/edition';
import type { DamageType } from '../combat/damage';
import type { Skill } from '../proficiency/skill';
import type { CharacterClass } from './characterClass';
import type { ContentSource } from './contentSource';
import type { CreatureSize } from './creatureSize';

export const CREATURE_TYPES = [
  'aberration',
  'beast',
  'celestial',
  'construct',
  'dragon',
  'elemental',
  'fey',
  'fiend',
  'giant',
  'humanoid',
  'monstrosity',
  'ooze',
  'plant',
  'undead',
] as const;
export type CreatureType = (typeof CREATURE_TYPES)[number];

export const MOVEMENT_MODES = ['walk', 'burrow', 'climb', 'fly', 'swim'] as const;
export type MovementMode = (typeof MOVEMENT_MODES)[number];

/** Bewegungsraten in Metern; jede Kreatur hat eine Schrittbewegungsrate, 0 = keine Fortbewegung am Boden. */
export type MonsterSpeeds = Readonly<{ walk: number } & Partial<Record<Exclude<MovementMode, 'walk'>, number>>>;

export interface MonsterDamage {
  /** Durchschnitt wie im Regelwerk, z. B. 7 bei „7 (2W4+2)“ */
  readonly average: number;
  /** null bei festem Schaden („1 Stichschaden“) */
  readonly dice: string | null;
  readonly type: DamageType;
}

/** Ein Angriff mit Angriffswurf */
export interface MonsterAttack {
  readonly kind: 'melee' | 'ranged' | 'meleeOrRanged';
  readonly attackBonus: number;
  /** Reichweite wie im Regelwerk, z. B. „1,5 m“ oder „24/96 m“ */
  readonly reach: string;
  /** Schaden bei einem Treffer; mehrere Teile bei „plus“ */
  readonly damage: readonly MonsterDamage[];
}

/** Ein Merkmal, eine Aktion, Bonusaktion, Reaktion oder legendäre Aktion des Werteblocks */
export interface MonsterTrait {
  readonly name: string;
  /** Markdown */
  readonly description: string;
  readonly attack: MonsterAttack | null;
}

export interface MonsterSkill {
  readonly skill: Skill;
  readonly bonus: number;
}

/**
 * Das Wesen wächst mit dem, der es ruft (Urtiere des Waldläufers): TP = `hitPoints` + Klassenstufe ×
 * `hitPointsPerLevel`, dazu Übungsbonus, Zauberangriff und Zauber-SG. Der Wertekasten selbst nennt feste Beispielwerte.
 */
export interface CreatureScaling {
  readonly characterClass: CharacterClass;
  readonly hitPoints: number;
  readonly hitPointsPerLevel: number;
}

/** Ein Wertekasten aus dem Bestiarium – Monster, Tiere und Nichtspielercharaktere */
export interface Monster {
  /** Global eindeutig: `${edition}:${slug}` */
  readonly id: string;
  readonly slug: string;
  readonly source: ContentSource;
  readonly edition: Edition;
  readonly name: string;
  /** Größe und Typ wie im Regelwerk, z. B. „Mittelgroßer Schwarm winziger Tiere“ */
  readonly typeText: string;
  /** Mehrere bei „Kleiner oder mittelgroßer Humanoide“ */
  readonly sizes: readonly CreatureSize[];
  readonly type: CreatureType;
  /** Schlagwörter in Klammern, z. B. „Engel“ */
  readonly tags: readonly string[];
  /** Größe der einzelnen Kreaturen eines Schwarms; null bei allen anderen */
  readonly swarmOf: CreatureSize | null;
  readonly alignment: string;
  readonly armorClass: number;
  /** Zusatz zur RK, z. B. „natürliche Rüstung“ */
  readonly armorClassNote: string | null;
  readonly hitPoints: number;
  /** Würfelausdruck der Trefferpunkte, z. B. „18W10+36“ */
  readonly hitDice: string;
  readonly speeds: MonsterSpeeds;
  readonly hover: boolean;
  /** Bewegungsrate wie im Regelwerk, mit Zusätzen wie „(nur in Wolfsgestalt)“ */
  readonly speedText: string;
  readonly abilities: AbilityScores;
  /** Rettungswurfboni aller sechs Attribute */
  readonly savingThrows: Readonly<Record<Ability, number>>;
  readonly skills: readonly MonsterSkill[];
  readonly initiative: number;
  readonly vulnerabilities: string | null;
  readonly resistances: string | null;
  readonly immunities: string | null;
  readonly conditionImmunities: string | null;
  /** Sinne ohne die passive Wahrnehmung; null = keine besonderen */
  readonly senses: string | null;
  readonly passivePerception: number;
  /** null = keine Sprachen */
  readonly languages: string | null;
  /** 2024: Ausrüstung, die die Kreatur bei sich hat */
  readonly gear: string | null;
  /** Herausforderungsgrad als Zahl, z. B. 0.25 für 1/4 */
  readonly challengeRating: number;
  readonly experience: number;
  /** 2024: Erfahrungspunkte, wenn die Kreatur in ihrem Hort angetroffen wird */
  readonly lairExperience: number | null;
  readonly proficiencyBonus: number;
  readonly traits: readonly MonsterTrait[];
  readonly actions: readonly MonsterTrait[];
  readonly bonusActions: readonly MonsterTrait[];
  readonly reactions: readonly MonsterTrait[];
  /** Einleitung der legendären Aktionen mit ihrer Anzahl; null ohne legendäre Aktionen */
  readonly legendaryActionsIntro: string | null;
  readonly legendaryActions: readonly MonsterTrait[];
  /** Hintergrund als Markdown; leer, wenn das Regelwerk keinen hat */
  readonly description: string;
  /** Fehlt bei Wesen mit festen Werten */
  readonly scaling?: CreatureScaling;
}

/** Ein Wertekasten ohne Kennung, Quelle und Regelversion – die vergibt, wer ihn einsetzt (z. B. ein Kampf). */
export type MonsterData = Omit<Monster, 'id' | 'slug' | 'source' | 'edition'>;

const FRACTIONS: Readonly<Record<number, string>> = { 0.125: '1/8', 0.25: '1/4', 0.5: '1/2' };

/** Erfahrungspunkte je Herausforderungsgrad, in beiden Regelversionen gleich */
const EXPERIENCE: Readonly<Record<number, number>> = {
  0: 10,
  0.125: 25,
  0.25: 50,
  0.5: 100,
  1: 200,
  2: 450,
  3: 700,
  4: 1100,
  5: 1800,
  6: 2300,
  7: 2900,
  8: 3900,
  9: 5000,
  10: 5900,
  11: 7200,
  12: 8400,
  13: 10000,
  14: 11500,
  15: 13000,
  16: 15000,
  17: 18000,
  18: 20000,
  19: 22000,
  20: 25000,
  21: 33000,
  22: 41000,
  23: 50000,
  24: 62000,
  25: 75000,
  26: 90000,
  27: 105000,
  28: 120000,
  29: 135000,
  30: 155000,
};

/** Alle Herausforderungsgrade von 0 bis 30 */
export const CHALLENGE_RATINGS: readonly number[] = [
  0,
  0.125,
  0.25,
  0.5,
  ...Array.from({ length: 30 }, (_, i) => i + 1),
];

/** Herausforderungsgrad in der Schreibweise des Regelwerks: 0.25 → „1/4“ */
export function challengeRatingText(challengeRating: number): string {
  return FRACTIONS[challengeRating] ?? String(challengeRating);
}

/** Übungsbonus nach Herausforderungsgrad: +2 bis HG 4, danach alle vier Grade +1 */
export function proficiencyBonusForChallenge(challengeRating: number): number {
  return 2 + Math.max(0, Math.ceil((challengeRating - 4) / 4));
}

/** „1/4“ → 0.25; null bei allem, was kein Herausforderungsgrad ist */
export function parseChallengeRating(text: string): number | null {
  const fraction = Object.entries(FRACTIONS).find(([, written]) => written === text.trim());
  if (fraction !== undefined) {
    return Number(fraction[0]);
  }
  return /^\d+$/.test(text.trim()) ? Number(text) : null;
}

/** Erfahrungspunkte nach Herausforderungsgrad; 0 bei allem, was kein Herausforderungsgrad ist */
export function experienceForChallenge(challengeRating: number): number {
  return EXPERIENCE[challengeRating] ?? 0;
}
