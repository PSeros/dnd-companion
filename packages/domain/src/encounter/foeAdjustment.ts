import type { AbilityScores } from '../abilities/abilityScore';
import type { MonsterTrait } from '../compendium/monster';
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
