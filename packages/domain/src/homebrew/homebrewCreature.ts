import { ABILITIES } from '../abilities/abilityScore';
import type { ItemVisibility } from '../campaign/campaignItem';
import { ITEM_VISIBILITIES } from '../campaign/campaignItem';
import { DAMAGE_TYPES } from '../combat/damage';
import { CREATURE_SIZES } from '../compendium/creatureSize';
import { CHALLENGE_RATINGS, CREATURE_TYPES, type MonsterData, type MonsterTrait } from '../compendium/monster';

export const CREATURE_BINDING_KINDS = ['spell', 'feature'] as const;
export type CreatureBindingKind = (typeof CREATURE_BINDING_KINDS)[number];

/**
 * Ein Zauber oder eine Fähigkeit, die diese Kreatur beim Beschwören vorschlägt. Beim Namen genannt wie die Kreaturen
 * der Zauber: So hält die Bindung auch, wenn ein Inhaltspaket umzieht.
 */
export interface CreatureBinding {
  readonly kind: CreatureBindingKind;
  readonly name: string;
}

export interface HomebrewCreature {
  readonly monster: MonsterData;
  /** Geheimes sehen im geteilten Abenteuer nur der Besitzer und die Spielleitung. */
  readonly visibility: ItemVisibility;
  readonly bindings: readonly CreatureBinding[];
}

const MAX_NAME_LENGTH = 80;
const MAX_SHORT_TEXT_LENGTH = 400;
const MAX_TEXT_LENGTH = 20_000;
const MAX_TRAITS = 40;
const MAX_BINDINGS = 20;
const MAX_DAMAGE_PARTS = 10;
const MAX_HIT_POINTS = 10_000;
const MAX_ARMOR_CLASS = 50;
const MAX_SCORE = 30;
const MAX_SPEED_METERS = 200;

export class InvalidCreatureError extends Error {
  constructor(reason: string) {
    super(`Ungültige Kreatur: ${reason}`);
    this.name = 'InvalidCreatureError';
  }
}

/** Prüft eine selbst angelegte Kreatur und schneidet Leerraum ab. */
export function validHomebrewCreature(creature: HomebrewCreature): HomebrewCreature {
  check(ITEM_VISIBILITIES.includes(creature.visibility), 'unbekannte Sichtbarkeit');
  check(creature.bindings.length <= MAX_BINDINGS, `höchstens ${MAX_BINDINGS} Bindungen`);
  return {
    monster: validMonster(creature.monster),
    visibility: creature.visibility,
    bindings: creature.bindings.map(validBinding),
  };
}

function validBinding({ kind, name }: CreatureBinding): CreatureBinding {
  check(CREATURE_BINDING_KINDS.includes(kind), 'unbekannte Bindung');
  return { kind, name: requiredName(name) };
}

function validMonster(monster: MonsterData): MonsterData {
  checkClassification(monster);
  checkValues(monster);
  checkTexts(monster);
  return {
    ...monster,
    name: requiredName(monster.name),
    traits: validTraits(monster.traits),
    actions: validTraits(monster.actions),
    bonusActions: validTraits(monster.bonusActions),
    reactions: validTraits(monster.reactions),
    legendaryActions: validTraits(monster.legendaryActions),
    description: monster.description.trim(),
  };
}

function checkClassification({ sizes, type, challengeRating }: MonsterData): void {
  check(sizes.length > 0 && sizes.every((size) => CREATURE_SIZES.includes(size)), 'unbekannte Größe');
  check(CREATURE_TYPES.includes(type), 'unbekannter Typ');
  check(CHALLENGE_RATINGS.includes(challengeRating), 'unbekannter Herausforderungsgrad');
}

function checkValues(monster: MonsterData): void {
  check(isWhole(monster.hitPoints, [1, MAX_HIT_POINTS]), `TP müssen 1–${MAX_HIT_POINTS} sein`);
  check(isWhole(monster.armorClass, [0, MAX_ARMOR_CLASS]), `RK muss 0–${MAX_ARMOR_CLASS} sein`);
  check(
    ABILITIES.every((ability) => isWhole(monster.abilities[ability], [1, MAX_SCORE])),
    `Attributswerte müssen 1–${MAX_SCORE} sein`,
  );
  check(
    Object.values(monster.speeds).every((speed) => speed >= 0 && speed <= MAX_SPEED_METERS),
    `Bewegungsraten müssen 0–${MAX_SPEED_METERS} m sein`,
  );
}

function checkTexts(monster: MonsterData): void {
  const { armorClassNote, vulnerabilities, resistances, immunities, conditionImmunities, senses, languages, gear } =
    monster;
  const notes = [
    armorClassNote,
    vulnerabilities,
    resistances,
    immunities,
    conditionImmunities,
    senses,
    languages,
    gear,
  ];
  check(
    [monster.typeText, monster.alignment, ...notes].every((text) => (text ?? '').length <= MAX_SHORT_TEXT_LENGTH),
    `Text darf höchstens ${MAX_SHORT_TEXT_LENGTH} Zeichen lang sein`,
  );
  check(
    [monster.description, monster.legendaryActionsIntro ?? ''].every((text) => text.length <= MAX_TEXT_LENGTH),
    `Beschreibung darf höchstens ${MAX_TEXT_LENGTH} Zeichen lang sein`,
  );
}

function validTraits(traits: readonly MonsterTrait[]): readonly MonsterTrait[] {
  check(traits.length <= MAX_TRAITS, `höchstens ${MAX_TRAITS} Einträge je Abschnitt`);
  return traits.map((trait) => {
    const damage = trait.attack?.damage ?? [];
    check(trait.description.length <= MAX_TEXT_LENGTH, 'Text ist zu lang');
    check(
      damage.length <= MAX_DAMAGE_PARTS && damage.every(({ type }) => DAMAGE_TYPES.includes(type)),
      'unbekannter Schaden',
    );
    return { ...trait, name: requiredName(trait.name), description: trait.description.trim() };
  });
}

function requiredName(value: string): string {
  const name = value.trim();
  check(name.length > 0 && name.length <= MAX_NAME_LENGTH, `Namen müssen 1–${MAX_NAME_LENGTH} Zeichen lang sein`);
  return name;
}

function isWhole(value: number, [min, max]: readonly [number, number]): boolean {
  return Number.isInteger(value) && value >= min && value <= max;
}

function check(condition: boolean, reason: string): void {
  if (!condition) {
    throw new InvalidCreatureError(reason);
  }
}
