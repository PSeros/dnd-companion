import type { Character } from '../character/character';
import type { NewEffect } from './effect';
import { addEffect, type EffectHolder } from './effectHolder';

type HolderUpdate = <T extends EffectHolder>(holder: T) => T;

/** Eine Änderung für alle, die an einem Charakter hängen; bleibt alles gleich, bleibt es dasselbe Objekt. */
export function updateEffectHolders(character: Character, update: HolderUpdate, now: Date): Character {
  return withHolders(character, { state: update(character.state), companions: character.companions.map(update) }, now);
}

export interface EffectDelivery {
  readonly targetIds: readonly string[];
  readonly effects: readonly NewEffect[];
  readonly nextId: () => string;
}

/** Legt die Wirkungen auf Charakter und Wesen, die zu den Zielen gehören; jedes Ziel bekommt eigene Kennungen. */
export function deliverEffects(character: Character, delivery: EffectDelivery, now: Date): Character {
  const reached = <T extends EffectHolder>(holder: T, id: string): T =>
    delivery.targetIds.includes(id)
      ? delivery.effects.reduce((current, effect) => addEffect(current, { ...effect, id: delivery.nextId() }), holder)
      : holder;
  const state = reached(character.state, character.id);
  const companions = character.companions.map((companion) => reached(companion, companion.id));
  return withHolders(character, { state, companions }, now);
}

function withHolders(character: Character, holders: Pick<Character, 'state' | 'companions'>, now: Date): Character {
  const { state, companions } = holders;
  const unchanged =
    state === character.state && companions.every((companion, index) => companion === character.companions[index]);
  return unchanged ? character : { ...character, state, companions, updatedAt: now };
}

/** Wen eine Wirkung innerhalb dieser Gruppe erreichen kann */
export function effectTargetIds(party: readonly Character[]): readonly string[] {
  return party.flatMap((hero) => [hero.id, ...hero.companions.map(({ id }) => id)]);
}
