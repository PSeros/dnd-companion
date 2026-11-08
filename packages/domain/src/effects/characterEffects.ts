import type { CharacterState } from '../character/characterState';
import {
  type Effect,
  effectsAfterConcentrationEnds,
  effectsAfterTurnBoundary,
  ticksOn,
  type TurnBoundaryEvent,
} from './effect';

export function addEffect(state: CharacterState, effect: Effect): CharacterState {
  return { ...state, effects: [...state.effects, effect] };
}

/** Ist die Wirkung schon abgelaufen, bleibt alles, wie es ist: Der Klick kam nur zu spät. */
export function endEffect(state: CharacterState, effectId: string): CharacterState {
  return { ...state, effects: state.effects.filter((effect) => effect.id !== effectId) };
}

export function withoutConcentrationEffects(state: CharacterState, concentratorId: string): CharacterState {
  return { ...state, effects: effectsAfterConcentrationEnds(state.effects, concentratorId).active };
}

/** Beendet oder von einem anderen Zauber abgelöst: Die gebundenen Effekte enden in beiden Fällen. */
export function concentrationEnded(before: CharacterState, after: CharacterState): boolean {
  return before.concentratingOn !== null && after.concentratingOn !== before.concentratingOn;
}

/** Trifft keine Wirkung, bleibt es dasselbe Objekt: Nur geänderte Helden werden gespeichert, das vermeidet Konflikte. */
export function stateAfterTurnBoundaries(state: CharacterState, events: readonly TurnBoundaryEvent[]): CharacterState {
  const ticks = events.some((event) => state.effects.some((effect) => ticksOn(effect, event)));
  return ticks ? { ...state, effects: events.reduce(effectsPast, state.effects) } : state;
}

function effectsPast(effects: readonly Effect[], event: TurnBoundaryEvent): readonly Effect[] {
  return effectsAfterTurnBoundary(effects, event).active;
}
