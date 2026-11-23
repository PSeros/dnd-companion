import { CONDITION_KEYS, type ConditionKey } from '../compendium/condition';
import type { RestKind } from '../rest/restKind';
import type { EffectChange } from './effectChange';

export const EFFECT_SOURCES = ['condition', 'spell', 'feature', 'item', 'custom'] as const;
export type EffectSource = (typeof EFFECT_SOURCES)[number];

/** Erschöpfung ist kein Effekt, sondern eine Stufe im Spielstand. */
export type EffectCondition = Exclude<ConditionKey, 'exhaustion'>;

export const EFFECT_CONDITIONS: readonly EffectCondition[] = CONDITION_KEYS.filter(
  (key): key is EffectCondition => key !== 'exhaustion',
);

export type TurnBoundary = 'startOfTurn' | 'endOfTurn';

export type EffectDuration =
  | { readonly kind: 'untilRemoved' }
  /** Zählt bei jeder passenden Zuggrenze des Ankers um eins herunter und endet bei 0. */
  | {
      readonly kind: 'rounds';
      readonly remaining: number;
      /** Die volle Dauer: Mit `remaining` ergibt sie den Anteil, den die Karte als Ring zeigt. */
      readonly total: number;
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
  /** Wer die Wirkung ausgelöst hat, als Name zum Zeitpunkt des Wirkens („von Elaria“) */
  readonly casterName?: string;
  /** Gilt nur, solange der Träger temporäre TP hat (Rüstung von Agathys); bei 0 endet sie. */
  readonly endsWithTemporaryHitPoints?: true;
}

/** Eine Wirkung, bevor sie eine Kennung hat */
export type NewEffect = Omit<Effect, 'id'>;

export interface EffectExpiry {
  readonly active: readonly Effect[];
  readonly expired: readonly Effect[];
}

export interface TurnBoundaryEvent {
  /** Woran die Dauer hängt: bei Helden die Charakter-ID, weil Effekte länger leben als ein Kampf */
  readonly anchorId: string;
  readonly boundary: TurnBoundary;
}

export function effectsAfterTurnBoundary(effects: readonly Effect[], event: TurnBoundaryEvent): EffectExpiry {
  const ticked = effects.map((effect) => (ticksOn(effect, event) ? countDown(effect, 1) : effect));
  return partition(ticked, runOut);
}

/** 1 Runde = 6 Sekunden */
export const ROUNDS_PER_MINUTE = 10;
export const ROUNDS_PER_HOUR = 600;

/**
 * Verstrichene Zeit, die die SL einträgt: Jede Dauer in Runden läuft um so viele Runden herunter, gleich an wessen Zug
 * sie hängt.
 */
export function effectsAfterTime(effects: readonly Effect[], rounds: number): EffectExpiry {
  return partition(
    effects.map((effect) => countDown(effect, rounds)),
    runOut,
  );
}

export function ticksOn(effect: Effect, event: TurnBoundaryEvent): boolean {
  const { duration } = effect;
  return duration.kind === 'rounds' && duration.anchorId === event.anchorId && duration.tickOn === event.boundary;
}

function countDown(effect: Effect, rounds: number): Effect {
  return effect.duration.kind === 'rounds'
    ? { ...effect, duration: { ...effect.duration, remaining: effect.duration.remaining - rounds } }
    : effect;
}

function runOut({ duration }: Effect): boolean {
  return duration.kind === 'rounds' && duration.remaining <= 0;
}

export function effectsAfterRest(effects: readonly Effect[], rest: RestKind): EffectExpiry {
  return partition(
    effects,
    ({ duration }) => duration.kind === 'untilRest' && (rest === 'longRest' || duration.rest === 'shortRest'),
  );
}

/** Sind die temporären TP verbraucht, enden die Wirkungen, die an ihnen hängen. */
export function effectsAfterTemporaryHitPoints(effects: readonly Effect[], temporary: number): EffectExpiry {
  return partition(effects, (effect) => temporary === 0 && effect.endsWithTemporaryHitPoints === true);
}

/** Endet die Konzentration einer Kreatur, enden alle Effekte, die daran hängen. */
export function effectsAfterConcentrationEnds(effects: readonly Effect[], concentratorId: string): EffectExpiry {
  return partition(effects, (effect) => effect.concentrationOf === concentratorId);
}

function partition(effects: readonly Effect[], expires: (effect: Effect) => boolean): EffectExpiry {
  return { active: effects.filter((effect) => !expires(effect)), expired: effects.filter(expires) };
}
