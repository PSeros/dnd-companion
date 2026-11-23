import type { CharacterState } from '../character/characterState';
import {
  type Effect,
  type EffectCondition,
  effectsAfterConcentrationEnds,
  effectsAfterTime,
  effectsAfterTurnBoundary,
  ticksOn,
  type TurnBoundaryEvent,
} from './effect';

/** Wer Wirkungen tragen kann: der Spielstand eines Charakters oder ein gerufenes Wesen */
export interface EffectHolder {
  readonly effects: readonly Effect[];
}

export function addEffect<T extends EffectHolder>(holder: T, effect: Effect): T {
  return { ...holder, effects: [...holder.effects, effect] };
}

/** Ist die Wirkung schon abgelaufen, bleibt alles, wie es ist: Der Klick kam nur zu spät. */
export function endEffect<T extends EffectHolder>(holder: T, effectId: string): T {
  return { ...holder, effects: holder.effects.filter((effect) => effect.id !== effectId) };
}

/** Ein Zustand liegt höchstens einmal an. Die Mechanik kommt aus dem Ruleset, darum bleiben die Änderungen leer. */
export function addCondition<T extends EffectHolder>(holder: T, condition: EffectCondition, id: string): T {
  return holder.effects.some((effect) => effect.condition === condition)
    ? holder
    : addEffect(holder, {
        id,
        name: condition,
        source: 'condition',
        condition,
        changes: [],
        duration: { kind: 'untilRemoved' },
      });
}

export function removeCondition<T extends EffectHolder>(holder: T, condition: EffectCondition): T {
  return holder.effects.some((effect) => effect.condition === condition)
    ? { ...holder, effects: holder.effects.filter((effect) => effect.condition !== condition) }
    : holder;
}

/** Ein Schalter: Liegt die Wirkung mit dieser Kennung schon an, verschwindet sie, sonst kommt sie dazu. */
export function toggleEffect<T extends EffectHolder>(holder: T, effect: Effect): T {
  return holder.effects.some(({ id }) => id === effect.id) ? endEffect(holder, effect.id) : addEffect(holder, effect);
}

/** Trifft es niemanden, bleibt es dasselbe Objekt: Nur wirklich Betroffene werden gespeichert. */
export function withoutConcentrationEffects<T extends EffectHolder>(holder: T, concentratorId: string): T {
  const { active, expired } = effectsAfterConcentrationEnds(holder.effects, concentratorId);
  return expired.length === 0 ? holder : { ...holder, effects: active };
}

/** Beendet oder von einem anderen Zauber abgelöst: Die gebundenen Effekte enden in beiden Fällen. */
export function concentrationEnded(before: CharacterState, after: CharacterState): boolean {
  return before.concentratingOn !== null && after.concentratingOn !== before.concentratingOn;
}

/** Trifft keine Wirkung, bleibt es dasselbe Objekt: Das vermeidet Konflikte mit gleichzeitigen Änderungen am Bogen. */
export function afterTurnBoundaries<T extends EffectHolder>(holder: T, events: readonly TurnBoundaryEvent[]): T {
  const ticks = events.some((event) => holder.effects.some((effect) => ticksOn(effect, event)));
  return ticks ? { ...holder, effects: events.reduce(effectsPast, holder.effects) } : holder;
}

function effectsPast(effects: readonly Effect[], event: TurnBoundaryEvent): readonly Effect[] {
  return effectsAfterTurnBoundary(effects, event).active;
}

/** Verstrichene Zeit; hat der Träger nichts mit Dauer in Runden, bleibt es dasselbe Objekt. */
export function afterElapsedTime<T extends EffectHolder>(holder: T, rounds: number): T {
  return holder.effects.some(({ duration }) => duration.kind === 'rounds')
    ? { ...holder, effects: effectsAfterTime(holder.effects, rounds).active }
    : holder;
}
