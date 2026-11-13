import type { Ability } from '../abilities/abilityScore';
import type { DamageType } from '../combat/damage';
import type { DamagePart, Item, WeaponStats } from '../compendium/item';
import { normalizeSearchText } from '../compendium/searchText';
import type { CreatureThreat } from '../effects/d20Scope';
import type { EffectChange } from '../effects/effectChange';
import type { WeaponCondition } from '../effects/weaponCondition';
import type { DerivedSheet, ExtraWeaponDamage } from '../sheet/derivedSheet';
import type { WeaponEffect } from '../sheet/sheetInput';
import { extraWeaponDamageOf } from '../sheet/sheetTraits';

export interface WeaponDamage {
  readonly dice: string;
  /** Attributsmodifikator plus magischer Bonus */
  readonly modifier: number;
  readonly type: DamageType;
}

/** Zusatzschaden nur unter einer Bedingung: Der Angriff nennt ihn, eingerechnet ist er nicht. */
export interface DamageHint extends DamagePart {
  readonly against?: CreatureThreat;
  readonly onNatural20?: true;
  /** Nur, wenn die Waffe geworfen wird */
  readonly thrown?: true;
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
  readonly damageHints: readonly DamageHint[];
  /** Ab diesem W20-Ergebnis kritisch (Verbesserter kritischer Treffer: 19) */
  readonly criticalRange: number;
}

type AttackSheet = Pick<
  DerivedSheet,
  'abilities' | 'proficiencyBonus' | 'attackRolls' | 'weaponEffects' | 'extraWeaponDamage' | 'criticalRange'
>;

export interface AttackContext {
  readonly proficient: boolean;
  /** Was nur für Angriffe mit dieser Waffe gilt (Flammenzunge: passiv und aus eingeschalteten Schaltern) */
  readonly ownChanges?: readonly EffectChange[];
}

/**
 * Angriff und Schaden mit einer Waffe: Finesse nimmt das bessere von Stärke und Geschicklichkeit,
 * Fernkampfwaffen Geschicklichkeit, alle anderen Stärke (auch beim Werfen); Pakt der Klinge erlaubt zusätzlich Charisma.
 */
export function weaponAttackOf(item: Item, sheet: AttackSheet, context: AttackContext): WeaponAttack | null {
  const weapon = item.weapon;
  if (weapon === null) {
    return null;
  }
  const ability = attackAbility(weapon, sheet);
  const modifier = sheet.abilities[ability].modifier + (item.bonus ?? 0);
  const proficiency = context.proficient ? sheet.proficiencyBonus : 0;
  const wielded = { weapon, ability };
  const own = context.ownChanges ?? [];
  const sum = bonusSum([
    ...sheet.weaponEffects.filter((effect) => weaponConditionMet(effect.when, wielded)),
    ...ownWeaponEffects(item.name, own),
  ]);
  const extra = extraDamageOf(wielded, [...sheet.extraWeaponDamage, ...extraWeaponDamageOf(own).map(asOwn)]);
  return {
    ability,
    proficient: context.proficient,
    attackBonus: modifier + proficiency + sheet.attackRolls.bonus + sum('attack'),
    damage: weapon.damage === null ? null : { ...weapon.damage, modifier: modifier + sum('damage') },
    versatileDamage:
      weapon.damage === null || weapon.versatileDice === null
        ? null
        : { dice: weapon.versatileDice, modifier, type: weapon.damage.type },
    extraDamage: [...weapon.extraDamage, ...extra.always],
    damageHints: extra.hints,
    criticalRange: sheet.criticalRange,
  };
}

/** Die Waffe und das Attribut, mit dem sie gerade geführt wird */
interface WieldedWeapon {
  readonly weapon: WeaponStats;
  readonly ability: Ability;
}

function bonusSum(effects: readonly WeaponEffect[]): (part: 'attack' | 'damage') => number {
  return (part) => effects.reduce((total, effect) => total + effect[part], 0);
}

function ownWeaponEffects(name: string, own: readonly EffectChange[]): WeaponEffect[] {
  return own.flatMap((change) =>
    change.kind === 'weaponBonus' ? [{ name, attack: change.attack, damage: change.damage, when: change.when }] : [],
  );
}

/** Was nur für diese Waffe gilt, gilt für sie ohne weitere Bedingung. */
function asOwn(extra: ExtraWeaponDamage): ExtraWeaponDamage {
  return extra.when === 'thisWeapon' ? { ...extra, when: undefined } : extra;
}

/** Ohne eigenen Schaden (Netz) kommt nichts dazu; ohne Schadensart zählt die der Waffe. */
function extraDamageOf(
  wielded: WieldedWeapon,
  extras: readonly ExtraWeaponDamage[],
): { readonly always: DamagePart[]; readonly hints: DamageHint[] } {
  const { damage } = wielded.weapon;
  if (damage === null) {
    return { always: [], hints: [] };
  }
  const parts = extras
    .filter((extra) => extraApplies(extra.when, wielded))
    .map((extra) => ({ extra, part: { dice: extra.dice, type: extra.type ?? damage.type } }));
  return {
    always: parts.filter(({ extra }) => !isConditional(extra)).map(({ part }) => part),
    hints: parts.filter(({ extra }) => isConditional(extra)).map(({ extra, part }) => hintOf(extra, part)),
  };
}

function extraApplies(when: WeaponCondition | undefined, wielded: WieldedWeapon): boolean {
  return (
    when === undefined ||
    weaponConditionMet(when, wielded) ||
    (when === 'thrownAttack' && wielded.weapon.properties.includes('thrown'))
  );
}

function isConditional(extra: ExtraWeaponDamage): boolean {
  return extra.against !== undefined || extra.onNatural20 === true || extra.when === 'thrownAttack';
}

function hintOf(extra: ExtraWeaponDamage, part: DamagePart): DamageHint {
  return {
    ...part,
    ...(extra.against === undefined ? {} : { against: extra.against }),
    ...(extra.onNatural20 === undefined ? {} : { onNatural20: extra.onNatural20 }),
    ...(extra.when === 'thrownAttack' ? { thrown: true } : {}),
  };
}

/**
 * Einhändig heißt hier: Nahkampfwaffe ohne „Zweihändig“; zweihändig geführt (Vielseitig) zählt nicht. Wurfwaffen
 * zählen auch, wenn sie im Nahkampf geführt werden. Bögen sind zweihändige Geschosswaffen ohne „Laden“, anders als
 * Armbrüste.
 */
const NEVER = (): boolean => false;

/** Was nur für diese Waffe gilt, rechnet `ownChanges`; Würfe und waffenlose Angriffe rechnet kein Waffenangriff. */
const CONDITION_MET: Readonly<Record<WeaponCondition, (wielded: WieldedWeapon) => boolean>> = {
  rangedWeapon: ({ weapon }) => weapon.kind === 'ranged',
  meleeWeapon: ({ weapon }) => weapon.kind === 'melee',
  oneHandedMeleeWeapon: ({ weapon }) => weapon.kind === 'melee' && !weapon.properties.includes('twoHanded'),
  heavyWeapon: ({ weapon }) => weapon.properties.includes('heavy'),
  thrownWeapon: ({ weapon }) => weapon.properties.includes('thrown'),
  strengthMeleeWeapon: ({ weapon, ability }) => weapon.kind === 'melee' && ability === 'strength',
  bow: ({ weapon }) => isBow(weapon),
  thisWeapon: NEVER,
  thrownAttack: NEVER,
  unarmed: NEVER,
};

function weaponConditionMet(condition: WeaponCondition, wielded: WieldedWeapon): boolean {
  return CONDITION_MET[condition](wielded);
}

function isBow(weapon: WeaponStats): boolean {
  const { properties } = weapon;
  return (
    weapon.kind === 'ranged' &&
    properties.includes('ammunition') &&
    properties.includes('twoHanded') &&
    !properties.includes('loading')
  );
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
