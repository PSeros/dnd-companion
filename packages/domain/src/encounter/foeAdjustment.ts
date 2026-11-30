import { ABILITIES, type AbilityScores } from '../abilities/abilityScore';
import type { Monster, MonsterTrait } from '../compendium/monster';
import { type Encounter, type FoeCombatant, InvalidFoeChangeError, updateFoes } from './encounter';

export interface FoeTraitText {
  readonly name: string;
  /** Markdown */
  readonly description: string;
}

/** Was die Spielleitung am Wertekasten eines Gegners für diesen Kampf ändern darf */
export interface FoeAdjustment {
  readonly name: string;
  readonly armorClass: number;
  readonly hitPoints: number;
  readonly initiative: number;
  /** Schrittbewegungsrate in Metern */
  readonly walkSpeed: number;
  readonly abilities: AbilityScores;
  readonly traits: readonly FoeTraitText[];
  readonly actions: readonly FoeTraitText[];
}

/** Die Werte, die die Spielleitung anpassen darf, gefüllt mit dem Wertekasten */
export function adjustmentOf(monster: Monster): FoeAdjustment {
  return {
    name: monster.name,
    armorClass: monster.armorClass,
    hitPoints: monster.hitPoints,
    initiative: monster.initiative,
    walkSpeed: monster.speeds.walk,
    abilities: monster.abilities,
    traits: monster.traits.map(({ name, description }) => ({ name, description })),
    actions: monster.actions.map(({ name, description }) => ({ name, description })),
  };
}

/** Hat die Spielleitung die Kopie eines Wertekastens für den Kampf nicht angepasst? Nur diese Werte kann sie ändern. */
export function isUnadjusted(copy: Monster, original: Monster): boolean {
  const [a, b] = [adjustmentOf(copy), adjustmentOf(original)];
  return (
    a.name === b.name &&
    a.armorClass === b.armorClass &&
    a.hitPoints === b.hitPoints &&
    a.initiative === b.initiative &&
    a.walkSpeed === b.walkSpeed &&
    ABILITIES.every((ability) => a.abilities[ability] === b.abilities[ability]) &&
    sameTexts(a.traits, b.traits) &&
    sameTexts(a.actions, b.actions)
  );
}

function sameTexts(a: readonly FoeTraitText[], b: readonly FoeTraitText[]): boolean {
  return (
    a.length === b.length &&
    a.every((text, index) => text.name === b[index]?.name && text.description === b[index]?.description)
  );
}

/** Ändert das Maximum, bleiben die erlittenen Wunden gleich. */
export function adjustFoes(encounter: Encounter, ids: readonly string[], adjustment: FoeAdjustment): Encounter {
  assertAdjustment(adjustment);
  return updateFoes(encounter, ids, (foe) => adjusted(foe, adjustment));
}

function adjusted(foe: FoeCombatant, adjustment: FoeAdjustment): FoeCombatant {
  const wounds = foe.hitPoints.maximum - foe.hitPoints.current;
  return {
    ...foe,
    dexterity: adjustment.abilities.dexterity,
    hitPoints: {
      ...foe.hitPoints,
      maximum: adjustment.hitPoints,
      current: Math.max(0, adjustment.hitPoints - wounds),
    },
    monster: {
      ...foe.monster,
      name: adjustment.name,
      armorClass: adjustment.armorClass,
      hitPoints: adjustment.hitPoints,
      initiative: adjustment.initiative,
      speeds: { ...foe.monster.speeds, walk: adjustment.walkSpeed },
      abilities: adjustment.abilities,
      traits: mergedTraits(foe.monster.traits, adjustment.traits),
      actions: mergedTraits(foe.monster.actions, adjustment.actions),
    },
  };
}

/** Angriffswerte bleiben erhalten, solange das Merkmal seinen Namen behält. */
function mergedTraits(existing: readonly MonsterTrait[], edited: readonly FoeTraitText[]): readonly MonsterTrait[] {
  return edited.map((trait) => ({
    ...trait,
    attack: existing.find((other) => other.name === trait.name)?.attack ?? null,
  }));
}

function assertAdjustment(adjustment: FoeAdjustment): void {
  const scores = Object.values(adjustment.abilities) as readonly number[];
  const valid =
    adjustment.name.trim() !== '' &&
    adjustment.hitPoints >= 1 &&
    adjustment.armorClass >= 0 &&
    adjustment.walkSpeed >= 0 &&
    scores.every((score) => score >= 1 && score <= 30);
  if (!valid) {
    throw new InvalidFoeChangeError(`Ungültige Werte für ${adjustment.name}`);
  }
}
