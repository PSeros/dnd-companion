import type { Ability } from '../abilities/abilityScore';
import type { DamageType } from '../combat/damage';
import type { DamagePart, Item, WeaponStats } from '../compendium/item';
import { normalizeSearchText } from '../compendium/searchText';
import type { WeaponCondition } from '../effects/weaponCondition';
import type { DerivedSheet } from '../sheet/derivedSheet';

export interface WeaponDamage {
  readonly dice: string;
  /** Attributsmodifikator plus magischer Bonus */
  readonly modifier: number;
  readonly type: DamageType;
}

export interface WeaponAttack {
  readonly ability: Ability;
  readonly proficient: boolean;
  readonly attackBonus: number;
  /** null bei Waffen ohne Schaden (Netz) */
  readonly damage: WeaponDamage | null;
  /** Schaden bei zweihändiger Führung (Vielseitig) */
  readonly versatileDamage: WeaponDamage | null;
  /** Kommt bei jedem Treffer dazu, ohne Modifikator */
  readonly extraDamage: readonly DamagePart[];
  /** Ab diesem W20-Ergebnis kritisch (Verbesserter kritischer Treffer: 19) */
  readonly criticalRange: number;
}

type AttackSheet = Pick<
  DerivedSheet,
  'abilities' | 'proficiencyBonus' | 'attackRolls' | 'weaponEffects' | 'extraWeaponDamage' | 'criticalRange'
>;

/**
 * Angriff und Schaden mit einer Waffe: Finesse nimmt das bessere von Stärke und Geschicklichkeit,
 * Fernkampfwaffen Geschicklichkeit, alle anderen Stärke (auch beim Werfen); Pakt der Klinge erlaubt zusätzlich Charisma.
 */
export function weaponAttackOf(
  item: Item,
  sheet: AttackSheet,
  training: { readonly proficient: boolean },
): WeaponAttack | null {
  const weapon = item.weapon;
  if (weapon === null) {
    return null;
  }
  const ability = attackAbility(weapon, sheet);
  const bonus = item.bonus ?? 0;
  const modifier = sheet.abilities[ability].modifier + bonus;
  const proficiency = training.proficient ? sheet.proficiencyBonus : 0;
  const wielded = { weapon, ability };
  const effects = sheet.weaponEffects.filter((effect) => weaponConditionMet(effect.when, wielded));
  const sum = (part: 'attack' | 'damage') => effects.reduce((total, effect) => total + effect[part], 0);
  return {
    ability,
    proficient: training.proficient,
    attackBonus: modifier + proficiency + sheet.attackRolls.bonus + sum('attack'),
    damage: weapon.damage === null ? null : { ...weapon.damage, modifier: modifier + sum('damage') },
    versatileDamage:
      weapon.damage === null || weapon.versatileDice === null
        ? null
        : { dice: weapon.versatileDice, modifier, type: weapon.damage.type },
    extraDamage: [...weapon.extraDamage, ...extraDamageFromEffects(wielded, sheet)],
    criticalRange: sheet.criticalRange,
  };
}

/** Die Waffe und das Attribut, mit dem sie gerade geführt wird */
interface WieldedWeapon {
  readonly weapon: WeaponStats;
  readonly ability: Ability;
}

/** Ohne eigenen Schaden (Netz) kommt nichts dazu; ohne Schadensart zählt die der Waffe. */
function extraDamageFromEffects(wielded: WieldedWeapon, sheet: AttackSheet): DamagePart[] {
  const { damage } = wielded.weapon;
  return damage === null
    ? []
    : sheet.extraWeaponDamage
        .filter((extra) => extra.when === undefined || weaponConditionMet(extra.when, wielded))
        .map((extra) => ({ dice: extra.dice, type: extra.type ?? damage.type }));
}

/**
 * Einhändig heißt hier: Nahkampfwaffe ohne „Zweihändig“; zweihändig geführt (Vielseitig) zählt nicht. Wurfwaffen
 * zählen auch, wenn sie im Nahkampf geführt werden.
 */
function weaponConditionMet(condition: WeaponCondition, { weapon, ability }: WieldedWeapon): boolean {
  switch (condition) {
    case 'rangedWeapon':
      return weapon.kind === 'ranged';
    case 'meleeWeapon':
      return weapon.kind === 'melee';
    case 'oneHandedMeleeWeapon':
      return weapon.kind === 'melee' && !weapon.properties.includes('twoHanded');
    case 'heavyWeapon':
      return weapon.properties.includes('heavy');
    case 'thrownWeapon':
      return weapon.properties.includes('thrown');
    case 'strengthMeleeWeapon':
      return weapon.kind === 'melee' && ability === 'strength';
  }
}

/** Ein fest eingestelltes Attribut gilt immer; sonst zählt das beste der erlaubten, bei Gleichstand das erste. */
function attackAbility(weapon: WeaponStats, sheet: AttackSheet): Ability {
  if (weapon.ability !== null) {
    return weapon.ability;
  }
  return allowedAbilities(weapon).reduce((best, ability) =>
    sheet.abilities[ability].modifier > sheet.abilities[best].modifier ? ability : best,
  );
}

function allowedAbilities(weapon: WeaponStats): readonly [Ability, ...Ability[]] {
  const usual: readonly [Ability, ...Ability[]] = weapon.properties.includes('finesse')
    ? ['strength', 'dexterity']
    : [weapon.kind === 'ranged' ? 'dexterity' : 'strength'];
  return weapon.properties.includes('pactOfTheBlade') ? [...usual, 'charisma'] : usual;
}

/**
 * Übung laut den Texten der Klassen („Einfache Waffen, Kriegswaffen“, „Dolche, Kampfstäbe …“, 2024 auch
 * „Kriegswaffen mit der Eigenschaft Finesse oder Leicht“). Einzelne Waffen stehen dort im Plural.
 */
export function isTrainedWith(item: Pick<Item, 'name' | 'weapon'>, trainingTexts: readonly string[]): boolean {
  const weapon = item.weapon;
  if (weapon === null) {
    return false;
  }
  return trainingTexts.some((text) =>
    text.split(/,| und /).some((part) => partCovers(normalizeSearchText(part), item.name, weapon)),
  );
}

function partCovers(part: string, name: string, weapon: WeaponStats): boolean {
  if (part.includes('einfache waffen')) {
    return weapon.category === 'simple';
  }
  if (part.includes('kriegswaffen')) {
    return weapon.category === 'martial' && meetsPropertyCondition(part, weapon);
  }
  return namesWeapon(part, name);
}

/** „Kriegswaffen mit der Eigenschaft Finesse oder Leicht“ gilt nur für Waffen mit einer dieser Eigenschaften. */
function meetsPropertyCondition(part: string, weapon: WeaponStats): boolean {
  if (!part.includes('eigenschaft')) {
    return true;
  }
  const wanted = [
    ...(part.includes('finesse') ? (['finesse'] as const) : []),
    ...(part.includes('leicht') ? (['light'] as const) : []),
  ];
  return wanted.some((property) => weapon.properties.includes(property));
}

const SHORTEST_WORD = 4;
const ALLOWED_INFLECTION = 2;
/** Ab dieser Länge zählt ein Wort auch als Teil eines zusammengesetzten Worts („Armbrust“ in „Handarmbrüste“). */
const COMPOUND_PART = 6;

/** Jedes Wort des Waffennamens findet sich im Teil, bis auf eine Pluralendung („Handarmbrust“ – „Handarmbrüste“). */
function namesWeapon(part: string, name: string): boolean {
  const partWords = part.split(/\s+/).filter((word) => word.length >= SHORTEST_WORD);
  const nameWords = normalizeSearchText(name.replace(/[()]/g, ' '))
    .split(/\s+/)
    .filter((word) => word.length >= SHORTEST_WORD);
  return nameWords.length > 0 && nameWords.every((word) => partWords.some((candidate) => matchesWord(word, candidate)));
}

function matchesWord(word: string, candidate: string): boolean {
  return sameStem(word, candidate) || (word.length >= COMPOUND_PART && candidate.includes(word));
}

function sameStem(a: string, b: string): boolean {
  let common = 0;
  while (common < a.length && a[common] === b[common]) {
    common += 1;
  }
  return common >= Math.min(a.length, b.length) - ALLOWED_INFLECTION;
}
