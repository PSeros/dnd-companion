import type { CharacterState } from '../character/characterState';
import type { Ruleset } from '../ruleset/ruleset';
import {
  type DeathSaves,
  deathSaveStatus,
  type DeathSaveStatus,
  NO_DEATH_SAVES,
  recordDamageWhileDown,
  recordDeathSave,
} from './deathSaves';
import { grantTemporaryHitPoints, heal, type HitPoints, takeDamage } from './hitPoints';

const DEATH_SAVES_REQUIRED = 3;
const D20 = 20;

export class InvalidHitPointChangeError extends Error {
  constructor(reason: string) {
    super(reason);
    this.name = 'InvalidHitPointChangeError';
  }
}

export class DeathSaveNotPossibleError extends Error {
  constructor() {
    super('Todesrettungswürfe gibt es nur bei 0 Trefferpunkten, solange der Charakter stirbt.');
    this.name = 'DeathSaveNotPossibleError';
  }
}

export interface DamageContext {
  readonly hitPointMaximum: number;
  readonly ruleset: Ruleset;
}

export interface CharacterDamageOutcome {
  readonly state: CharacterState;
  /** SG des Konzentrationsrettungswurfs; null, wenn keine Konzentration (mehr) läuft */
  readonly concentrationSaveDc: number | null;
}

/**
 * Temporäre TP fangen zuerst ab, 2014 dann die Tiergestalt, deren Restschaden auf den Charakter übergeht. Bei 0 TP
 * ist der Charakter bewusstlos: Tiergestalt und Konzentration enden, weiterer Schaden kostet Todesrettungswürfe.
 */
export function damageCharacter(state: CharacterState, amount: number, context: DamageContext): CharacterDamageOutcome {
  assertAmount(amount);
  const afterTemporary = Math.max(0, amount - state.temporaryHitPoints);
  const shaped = damageWildShape(
    { ...state, temporaryHitPoints: Math.max(0, state.temporaryHitPoints - amount) },
    afterTemporary,
  );
  const outcome = takeDamage(
    { current: shaped.state.hitPoints, maximum: context.hitPointMaximum, temporary: 0 },
    shaped.excess,
  );
  const deathSaves = deathSavesAfterDamage(shaped.state.deathSaves, outcome);
  const down = outcome.hitPoints.current === 0;
  const next: CharacterState = {
    ...shaped.state,
    hitPoints: outcome.hitPoints.current,
    deathSaves,
    wildShape: down ? null : shaped.state.wildShape,
    concentratingOn: down ? null : shaped.state.concentratingOn,
  };
  return {
    state: next,
    concentrationSaveDc: next.concentratingOn === null ? null : context.ruleset.concentrationSaveDc(amount),
  };
}

function damageWildShape(state: CharacterState, amount: number): { state: CharacterState; excess: number } {
  const form = state.wildShape?.hitPoints ?? null;
  if (state.wildShape === null || form === null || amount === 0) {
    return { state, excess: amount };
  }
  if (amount < form.current) {
    return {
      state: { ...state, wildShape: { ...state.wildShape, hitPoints: { ...form, current: form.current - amount } } },
      excess: 0,
    };
  }
  return { state: { ...state, wildShape: null }, excess: amount - form.current };
}

function deathSavesAfterDamage(saves: DeathSaves, outcome: ReturnType<typeof takeDamage>): DeathSaves {
  if (outcome.instantDeath) {
    return { ...saves, failures: DEATH_SAVES_REQUIRED };
  }
  if (outcome.droppedToZero) {
    return NO_DEATH_SAVES;
  }
  return outcome.damagedWhileDown ? recordDamageWhileDown(saves) : saves;
}

/** Die TP, die Heilung füllt: 2014 in Tiergestalt die der Gestalt, sonst die eigenen */
export function healedHitPoints(state: CharacterState, hitPointMaximum: number): HitPoints {
  const form = state.wildShape?.hitPoints ?? null;
  return form === null ? asHitPoints(state, hitPointMaximum) : { ...form, temporary: 0 };
}

/** 2014 heilt die Tiergestalt mit eigenen TP; wer bei 0 TP Heilung erhält, kommt zu sich (auch nach dem Tod). */
export function healCharacter(state: CharacterState, amount: number, hitPointMaximum: number): CharacterState {
  assertAmount(amount);
  const form = state.wildShape?.hitPoints ?? null;
  if (state.wildShape !== null && form !== null) {
    const healed = heal({ ...form, temporary: 0 }, amount);
    return { ...state, wildShape: { ...state.wildShape, hitPoints: { ...form, current: healed.current } } };
  }
  const healed = heal(asHitPoints(state, hitPointMaximum), amount);
  return { ...state, hitPoints: healed.current, deathSaves: NO_DEATH_SAVES };
}

export function grantCharacterTemporaryHitPoints(state: CharacterState, amount: number): CharacterState {
  assertAmount(amount);
  return {
    ...state,
    temporaryHitPoints: grantTemporaryHitPoints(asHitPoints(state, state.hitPoints), amount).temporary,
  };
}

/** Der eingetippte W20; eine natürliche 20 bringt 1 TP zurück. */
export function rollDeathSaveFor(state: CharacterState, natural: number): CharacterState {
  assertDying(state);
  if (!Number.isInteger(natural) || natural < 1 || natural > D20) {
    throw new InvalidHitPointChangeError(`Kein W20-Ergebnis: ${natural}`);
  }
  const result = recordDeathSave(state.deathSaves, natural);
  return result.regainsHitPoint
    ? { ...state, hitPoints: 1, deathSaves: NO_DEATH_SAVES }
    : { ...state, deathSaves: result.saves };
}

export type DeathSaveMark = 'success' | 'failure';

/** Von Hand korrigieren, etwa nach einem kritischen Treffer (zwei Fehlschläge) */
export function adjustDeathSaves(
  state: CharacterState,
  change: { readonly mark: DeathSaveMark; readonly delta: 1 | -1 },
): CharacterState {
  if (state.hitPoints > 0) {
    throw new DeathSaveNotPossibleError();
  }
  const key = change.mark === 'success' ? 'successes' : 'failures';
  const count = Math.min(DEATH_SAVES_REQUIRED, Math.max(0, state.deathSaves[key] + change.delta));
  return { ...state, deathSaves: { ...state.deathSaves, [key]: count } };
}

/** null, solange der Charakter Trefferpunkte hat */
export function dyingStatusOf(state: CharacterState): DeathSaveStatus | null {
  return state.hitPoints > 0 ? null : deathSaveStatus(state.deathSaves);
}

function assertDying(state: CharacterState): void {
  if (dyingStatusOf(state) !== 'dying') {
    throw new DeathSaveNotPossibleError();
  }
}

function assertAmount(amount: number): void {
  if (!Number.isInteger(amount) || amount < 1) {
    throw new InvalidHitPointChangeError(`Kein gültiger Betrag: ${amount}`);
  }
}

function asHitPoints(state: CharacterState, maximum: number): HitPoints {
  return { current: state.hitPoints, maximum, temporary: state.temporaryHitPoints };
}
