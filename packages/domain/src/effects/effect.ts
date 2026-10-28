import type { ConditionKey } from '../compendium/condition';
import type { RestKind } from '../rest/restKind';
import type { EffectChange } from './effectChange';

export const EFFECT_SOURCES = ['condition', 'spell', 'feature', 'item', 'custom'] as const;
export type EffectSource = (typeof EFFECT_SOURCES)[number];

/** Erschöpfung ist kein Effekt, sondern eine Stufe im Spielstand. */
export type EffectCondition = Exclude<ConditionKey, 'exhaustion'>;

export type TurnBoundary = 'startOfTurn' | 'endOfTurn';

export type EffectDuration =
  | { readonly kind: 'untilRemoved' }
  /** Zählt bei jeder passenden Zuggrenze des Ankers um eins herunter und endet bei 0. */
  | {
      readonly kind: 'rounds';
      readonly remaining: number;
      readonly tickOn: TurnBoundary;
      readonly anchorId: string;
    }
  /** Endet mit der nächsten Rast dieser Art; eine lange Rast beendet auch „bis zur kurzen Rast“. */
  | { readonly kind: 'untilRest'; readonly rest: RestKind };

/** Buff, Debuff oder Zustand auf einer Kreatur. */
export interface Effect {
  readonly id: string;
  readonly name: string;
  readonly source: EffectSource;
  /** Bei Zuständen kommt die Mechanik aus dem Ruleset der jeweiligen Regelversion. */
  readonly condition?: EffectCondition;
  readonly changes: readonly EffectChange[];
  readonly duration: EffectDuration;
  /** ID der Kreatur, deren Konzentration den Effekt aufrechterhält */
  readonly concentrationOf?: string;
}

export interface EffectExpiry {
  readonly active: readonly Effect[];
  readonly expired: readonly Effect[];
}

export interface TurnBoundaryEvent {
  readonly combatantId: string;
  readonly boundary: TurnBoundary;
}

export function effectsAfterTurnBoundary(effects: readonly Effect[], event: TurnBoundaryEvent): EffectExpiry {
  const ticked = effects.map((effect) => (ticksOn(effect, event) ? countDown(effect) : effect));
  return partition(ticked, (effect) => effect.duration.kind === 'rounds' && effect.duration.remaining <= 0);
}

function ticksOn(effect: Effect, event: TurnBoundaryEvent): boolean {
  const { duration } = effect;
  return duration.kind === 'rounds' && duration.anchorId === event.combatantId && duration.tickOn === event.boundary;
}

function countDown(effect: Effect): Effect {
  return effect.duration.kind === 'rounds'
    ? { ...effect, duration: { ...effect.duration, remaining: effect.duration.remaining - 1 } }
    : effect;
}

export function effectsAfterRest(effects: readonly Effect[], rest: RestKind): EffectExpiry {
  return partition(
    effects,
    ({ duration }) => duration.kind === 'untilRest' && (rest === 'longRest' || duration.rest === 'shortRest'),
  );
}

/** Endet die Konzentration einer Kreatur, enden alle Effekte, die daran hängen. */
export function effectsAfterConcentrationEnds(effects: readonly Effect[], concentratorId: string): EffectExpiry {
  return partition(effects, (effect) => effect.concentrationOf === concentratorId);
}

function partition(effects: readonly Effect[], expires: (effect: Effect) => boolean): EffectExpiry {
  return { active: effects.filter((effect) => !expires(effect)), expired: effects.filter(expires) };
}
