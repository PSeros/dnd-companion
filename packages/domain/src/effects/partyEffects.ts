import type { Character } from '../character/character';
import { grantCharacterTemporaryHitPoints, healCharacter, healedHitPoints } from '../combat/characterHitPoints';
import { healableToHalf, type HitPoints } from '../combat/hitPoints';
import type { Monster } from '../compendium/monster';
import {
  grantCompanionTemporaryHitPoints,
  healCompanion,
  newCompanions,
  withAddedCompanions,
  withFavoriteCreature,
} from '../companion/companion';
import { type EffectCondition, effectsAfterTemporaryHitPoints, effectsAfterTime, type NewEffect } from './effect';
import {
  addEffect,
  afterElapsedTime,
  type EffectHolder,
  removeCondition,
  withoutConcentrationEffects,
} from './effectHolder';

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

/**
 * Legt die Wirkungen auf Charakter und Wesen, die zu den Zielen gehören; jedes Ziel bekommt eigene Kennungen. Wirkt
 * derselbe Wirker denselben Zauber neu, ersetzt die neue Wirkung die alte.
 */
export function deliverEffects(character: Character, delivery: EffectDelivery, now: Date): Character {
  const reached = <T extends EffectHolder>(holder: T, id: string): T =>
    delivery.targetIds.includes(id)
      ? delivery.effects.reduce(
          (current, effect) => addEffect(withoutRecast(current, effect), { ...effect, id: delivery.nextId() }),
          holder,
        )
      : holder;
  const state = reached(character.state, character.id);
  const companions = character.companions.map((companion) => reached(companion, companion.id));
  return withHolders(character, { state, companions }, now);
}

function withoutRecast<T extends EffectHolder>(holder: T, effect: NewEffect): T {
  const recast = (existing: NewEffect) =>
    existing.casterName !== undefined && existing.casterName === effect.casterName && existing.name === effect.name;
  return holder.effects.some(recast)
    ? { ...holder, effects: holder.effects.filter((existing) => !recast(existing)) }
    : holder;
}

/** Wer keine temporären TP mehr hat, verliert die Wirkungen, die an ihnen hängen; bei Charakter und Wesen. */
export function endEffectsWithoutTemporaryHitPoints(character: Character, now: Date): Character {
  const lapsed = <T extends EffectHolder>(holder: T, temporary: number): T => {
    const { active, expired } = effectsAfterTemporaryHitPoints(holder.effects, temporary);
    return expired.length === 0 ? holder : { ...holder, effects: active };
  };
  const state = lapsed(character.state, character.state.temporaryHitPoints);
  const companions = character.companions.map((companion) => lapsed(companion, companion.hitPoints.temporary));
  return withHolders(character, { state, companions }, now);
}

/** Endet die Konzentration, enden die gebundenen Wirkungen, und was sie gerufen hat, verschwindet. */
export function endConcentrationOn(character: Character, concentratorId: string, now: Date): Character {
  const cleared = updateEffectHolders(character, (holder) => withoutConcentrationEffects(holder, concentratorId), now);
  const companions = cleared.companions.filter(({ concentrationOf }) => concentrationOf !== concentratorId);
  return companions.length === cleared.companions.length ? cleared : { ...cleared, companions, updatedAt: now };
}

export class InvalidTimePassageError extends Error {
  constructor(rounds: number) {
    super(`Ungültige verstrichene Zeit: ${rounds} Runden`);
    this.name = 'InvalidTimePassageError';
  }
}

export interface TimePassage {
  readonly rounds: number;
  readonly now: Date;
}

/**
 * Die SL trägt verstrichene Zeit ein. Läuft dabei eine Wirkung ab, die an Konzentration hängt, ist der Zauber vorbei:
 * Die Konzentration des Wirkenden endet mit allem, was daran hängt, auch bei den anderen Helden.
 */
export function partyAfterTime(heroes: readonly Character[], passage: TimePassage): Character[] {
  if (!Number.isInteger(passage.rounds) || passage.rounds < 1) {
    throw new InvalidTimePassageError(passage.rounds);
  }
  const ended = new Set(heroes.flatMap((hero) => expiredConcentrations(hero, passage.rounds)));
  return heroes.map((hero) =>
    [...ended].reduce(
      (current, casterId) => endConcentrationOn(current, casterId, passage.now),
      heroAfterTime(hero, { passage, ended }),
    ),
  );
}

function expiredConcentrations(hero: Character, rounds: number): string[] {
  return [hero.state, ...hero.companions].flatMap((holder) =>
    effectsAfterTime(holder.effects, rounds).expired.flatMap(({ concentrationOf }) => concentrationOf ?? []),
  );
}

function heroAfterTime(
  hero: Character,
  input: { readonly passage: TimePassage; readonly ended: ReadonlySet<string> },
): Character {
  const { rounds, now } = input.passage;
  const passed = updateEffectHolders(hero, (holder) => afterElapsedTime(holder, rounds), now);
  return input.ended.has(hero.id) && passed.state.concentratingOn !== null
    ? { ...passed, state: { ...passed.state, concentratingOn: null }, updatedAt: now }
    : passed;
}

export interface TargetHealing {
  readonly targetIds: readonly string[];
  readonly amount: number;
  /** TP-Maximum des Charakters; Wesen kennen ihres selbst */
  readonly maximum: number;
  readonly upToHalf?: true;
}

export function healTargets(character: Character, healing: TargetHealing, now: Date): Character {
  const { targetIds, maximum } = healing;
  const state = character.state;
  const amount = targetIds.includes(character.id) ? healingFor(healedHitPoints(state, maximum), healing) : 0;
  const companions = character.companions.map((companion) => {
    const healed = targetIds.includes(companion.id) ? healingFor(companion.hitPoints, healing) : 0;
    return healed === 0 ? companion : healCompanion(companion, healed);
  });
  return withHolders(
    character,
    { state: amount === 0 ? state : healCharacter(state, amount, maximum), companions },
    now,
  );
}

/** 0, wenn die Heilung bei der Hälfte endet und das Ziel schon darüber liegt */
function healingFor(hitPoints: HitPoints, { amount, upToHalf }: TargetHealing): number {
  return upToHalf === true ? Math.min(amount, healableToHalf(hitPoints)) : amount;
}

export function grantTemporaryHitPointsTo(
  character: Character,
  grant: { readonly targetIds: readonly string[]; readonly amount: number },
  now: Date,
): Character {
  const { targetIds, amount } = grant;
  const state = targetIds.includes(character.id)
    ? grantCharacterTemporaryHitPoints(character.state, amount)
    : character.state;
  const companions = character.companions.map((companion) =>
    targetIds.includes(companion.id) ? grantCompanionTemporaryHitPoints(companion, amount) : companion,
  );
  return withHolders(character, { state, companions }, now);
}

/** Schwache Genesung und Verwandte: Die Zustände enden bei Charakter und Wesen, die zu den Zielen gehören. */
export function removeConditionsFrom(
  character: Character,
  cure: { readonly targetIds: readonly string[]; readonly conditions: readonly EffectCondition[] },
  now: Date,
): Character {
  const cured = <T extends EffectHolder>(holder: T, id: string): T =>
    cure.targetIds.includes(id)
      ? cure.conditions.reduce((current, condition) => removeCondition(current, condition), holder)
      : holder;
  const state = cured(character.state, character.id);
  const companions = character.companions.map((companion) => cured(companion, companion.id));
  return withHolders(character, { state, companions }, now);
}

export interface CreatureSummon {
  readonly creature: Monster;
  readonly ids: readonly string[];
  readonly concentrationOf: string | null;
  /** Kennung des Eintrags, der ruft */
  readonly summonedBy: string;
  /** Neu gewirkt ersetzt der Eintrag, was er selbst gerufen hat. */
  readonly exclusive: boolean;
}

/** Die gewählte Kreatur wird Favorit und gerufen; ist sie schon da, kommt keine zweite. */
export function summonCreature(character: Character, summon: CreatureSummon, now: Date): Character {
  const { creature, ids, concentrationOf, summonedBy, exclusive } = summon;
  const remaining = exclusive
    ? character.companions.filter((companion) => companion.summonedBy !== summonedBy)
    : character.companions;
  const called = newCompanions(creature, ids).map((companion) => ({
    ...companion,
    summonedBy,
    ...(concentrationOf === null ? {} : { concentrationOf }),
  }));
  const present = remaining.some((companion) => companion.creature.id === creature.id);
  return {
    ...character,
    favoriteCreatureIds: withFavoriteCreature(character.favoriteCreatureIds, creature.id),
    companions: present ? remaining : withAddedCompanions(remaining, called),
    updatedAt: now,
  };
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
