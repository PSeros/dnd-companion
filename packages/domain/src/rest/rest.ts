import type { CharacterState } from '../character/characterState';
import { type HitDicePool, type HitDie, type RegainedHitDice, regainHitDice } from '../character/hitDice';
import { NO_DEATH_SAVES } from '../combat/deathSaves';
import { type Effect, effectsAfterRest } from '../effects/effect';
import type { Ruleset } from '../ruleset/ruleset';
import type { RollDie } from '../dice/diceRoll';
import { rechargeResources, type ResourcePool, type RestoredResource } from './resourcePool';

/** Werte aus dem berechneten Charakterbogen, die eine Rast braucht */
export interface RestContext {
  readonly ruleset: Ruleset;
  readonly resources: readonly ResourcePool[];
  readonly hitDice: readonly HitDicePool[];
  readonly hitPointMaximum: number;
}

/** „Was wurde zurückgesetzt?“ – für die Zusammenfassung nach der Rast */
export interface RestSummary {
  readonly hitPointsRegained: number;
  readonly resourcesRestored: readonly RestoredResource[];
  readonly hitDiceRegained: readonly RegainedHitDice[];
  readonly exhaustionRemoved: number;
  readonly effectsEnded: readonly Effect[];
}

export interface RestOutcome {
  readonly state: CharacterState;
  readonly summary: RestSummary;
}

export class RestNotPossibleError extends Error {
  constructor(reason: string) {
    super(reason);
    this.name = 'RestNotPossibleError';
  }
}

export function finishShortRest(state: CharacterState, context: RestContext): RestOutcome {
  const recharge = rechargeResources(context.resources, state.resourcesUsed, 'shortRest');
  const effects = effectsAfterRest(state.effects, 'shortRest');
  return {
    state: { ...state, resourcesUsed: recharge.usage, effects: effects.active },
    summary: {
      hitPointsRegained: 0,
      resourcesRestored: recharge.restored,
      hitDiceRegained: [],
      exhaustionRemoved: 0,
      effectsEnded: effects.expired,
    },
  };
}

/** Eine lange Rast beginnt nur mit mindestens 1 TP (beide Regelversionen). */
export function finishLongRest(state: CharacterState, context: RestContext): RestOutcome {
  if (state.hitPoints === 0) {
    throw new RestNotPossibleError('Für eine lange Rast braucht der Charakter mindestens 1 Trefferpunkt.');
  }
  const recharge = rechargeResources(context.resources, state.resourcesUsed, 'longRest');
  const effects = effectsAfterRest(state.effects, 'longRest');
  const hitDice = recoveredHitDice(state, context);
  const exhaustion = Math.max(0, state.exhaustion - 1);
  return {
    state: {
      ...state,
      hitPoints: context.hitPointMaximum,
      temporaryHitPoints: 0,
      deathSaves: NO_DEATH_SAVES,
      exhaustion,
      resourcesUsed: recharge.usage,
      hitDiceSpent: hitDice.spent,
      effects: effects.active,
    },
    summary: {
      hitPointsRegained: Math.max(0, context.hitPointMaximum - state.hitPoints),
      resourcesRestored: recharge.restored,
      hitDiceRegained: hitDice.regained,
      exhaustionRemoved: state.exhaustion - exhaustion,
      effectsEnded: effects.expired,
    },
  };
}

function recoveredHitDice(state: CharacterState, context: RestContext) {
  const total = context.hitDice.reduce((sum, pool) => sum + pool.total, 0);
  return regainHitDice(context.hitDice, state.hitDiceSpent, context.ruleset.hitDiceRegainedOnLongRest(total));
}

export interface HitDieSpending {
  readonly die: HitDie;
  readonly constitutionModifier: number;
  readonly context: Pick<RestContext, 'hitDice' | 'hitPointMaximum'>;
}

export interface HitDieOutcome {
  readonly state: CharacterState;
  readonly rolled: number;
  readonly healed: number;
}

/** Während einer kurzen Rast: Trefferwürfel + KON-Modifikator heilen (mindestens 0). */
export function spendHitDie(state: CharacterState, spending: HitDieSpending, rollDie: RollDie): HitDieOutcome {
  const { die, constitutionModifier, context } = spending;
  const total = context.hitDice.find((pool) => pool.die === die)?.total ?? 0;
  const spent = state.hitDiceSpent[die] ?? 0;
  if (spent >= total) {
    throw new RestNotPossibleError(`Keine W${die}-Trefferwürfel mehr übrig.`);
  }
  const rolled = rollDie(die);
  const hitPoints = Math.min(context.hitPointMaximum, state.hitPoints + Math.max(0, rolled + constitutionModifier));
  return {
    state: { ...state, hitPoints, hitDiceSpent: { ...state.hitDiceSpent, [die]: spent + 1 } },
    rolled,
    healed: hitPoints - state.hitPoints,
  };
}

/** Der Trefferwürfel wurde am Tisch gewürfelt; die App übernimmt nur das Ergebnis. */
export function spendRolledHitDie(state: CharacterState, spending: HitDieSpending, rolled: number): HitDieOutcome {
  if (!Number.isInteger(rolled) || rolled < 1 || rolled > spending.die) {
    throw new RestNotPossibleError(`Kein W${spending.die}-Ergebnis: ${rolled}`);
  }
  return spendHitDie(state, spending, () => rolled);
}
