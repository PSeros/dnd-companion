import { describe, expect, it } from 'vitest';
import { type CharacterState, freshCharacterState } from '../character/characterState';
import { rulesetFor } from '../ruleset/rulesetFor';
import {
  adjustDeathSaves,
  damageCharacter,
  DeathSaveNotPossibleError,
  dyingStatusOf,
  grantCharacterTemporaryHitPoints,
  healCharacter,
  InvalidHitPointChangeError,
  rollDeathSaveFor,
} from './characterHitPoints';

const context = { hitPointMaximum: 38, ruleset: rulesetFor('2014') };

const character = (changes: Partial<CharacterState> = {}): CharacterState => ({
  ...freshCharacterState(38),
  hitPoints: 23,
  ...changes,
});

const inBeastForm = (current: number): Partial<CharacterState> => ({
  wildShape: { formId: 'bär', name: 'Braunbär', hitPoints: { current, maximum: 34 } },
});

const down = (successes: number, failures: number): CharacterState =>
  character({ hitPoints: 0, deathSaves: { successes, failures } });

describe('damageCharacter', () => {
  it('Given temporäre TP, When Schaden kommt, Then fangen sie zuerst ab', () => {
    const { state } = damageCharacter(character({ temporaryHitPoints: 5 }), 12, context);

    expect([state.hitPoints, state.temporaryHitPoints]).toEqual([16, 0]);
  });

  it('Given eine Tiergestalt mit eigenen TP, When Schaden kommt, Then trifft er die Gestalt', () => {
    const { state } = damageCharacter(character(inBeastForm(20)), 12, context);

    expect([state.wildShape?.hitPoints?.current, state.hitPoints]).toEqual([8, 23]);
  });

  it('Given eine Tiergestalt, When der Schaden ihre TP übersteigt, Then endet sie und der Rest trifft den Charakter', () => {
    const { state } = damageCharacter(character(inBeastForm(5)), 12, context);

    expect([state.wildShape, state.hitPoints]).toEqual([null, 16]);
  });

  it('Given Konzentration, When Schaden kommt, Then nennt das Ergebnis den SG', () => {
    const outcome = damageCharacter(character({ concentratingOn: 'Mondstrahl', hitPoints: 38 }), 24, context);

    expect(outcome.concentrationSaveDc).toBe(12);
  });

  it('Given keine Konzentration, When Schaden kommt, Then gibt es keinen Rettungswurf', () => {
    expect(damageCharacter(character(), 24, context).concentrationSaveDc).toBeNull();
  });

  it('Given Konzentration, When der Charakter auf 0 TP fällt, Then endet sie ohne Rettungswurf', () => {
    const outcome = damageCharacter(character({ concentratingOn: 'Mondstrahl' }), 30, context);

    expect([outcome.state.concentratingOn, outcome.concentrationSaveDc]).toEqual([null, null]);
  });

  it('Given eine Tiergestalt, When der Charakter auf 0 TP fällt, Then endet sie', () => {
    const { state } = damageCharacter(character({ ...inBeastForm(2), hitPoints: 4 }), 10, context);

    expect([state.hitPoints, state.wildShape]).toEqual([0, null]);
  });

  it('Given 0 TP, When Schaden kommt, Then zählt er als Fehlschlag', () => {
    const { state } = damageCharacter(down(1, 0), 3, context);

    expect(state.deathSaves).toEqual({ successes: 1, failures: 1 });
  });

  it('Given 0 TP, When der Schaden das Maximum erreicht, Then ist der Charakter tot', () => {
    const { state } = damageCharacter(down(0, 0), 38, context);

    expect(dyingStatusOf(state)).toBe('dead');
  });

  it('Given alte Todesrettungswürfe, When der Charakter erneut auf 0 TP fällt, Then beginnen sie neu', () => {
    const { state } = damageCharacter(character({ deathSaves: { successes: 0, failures: 2 } }), 30, context);

    expect(state.deathSaves).toEqual({ successes: 0, failures: 0 });
  });

  it('Given ein Betrag von 0, When Schaden kommt, Then wird er abgelehnt', () => {
    expect(() => damageCharacter(character(), 0, context)).toThrow(InvalidHitPointChangeError);
  });
});

describe('healCharacter', () => {
  it('Given verlorene TP, When geheilt wird, Then steigen sie bis zum Maximum', () => {
    expect(healCharacter(character(), 30, 38).hitPoints).toBe(38);
  });

  it('Given 0 TP, When geheilt wird, Then beginnen die Todesrettungswürfe neu', () => {
    expect(healCharacter(down(2, 2), 4, 38).deathSaves).toEqual({ successes: 0, failures: 0 });
  });

  it('Given eine Tiergestalt mit eigenen TP, When geheilt wird, Then heilt die Gestalt', () => {
    const state = healCharacter(character(inBeastForm(20)), 30, 38);

    expect([state.wildShape?.hitPoints?.current, state.hitPoints]).toEqual([34, 23]);
  });
});

describe('grantCharacterTemporaryHitPoints', () => {
  it('Given temporäre TP, When weniger dazukommen, Then bleibt der höhere Wert', () => {
    expect(grantCharacterTemporaryHitPoints(character({ temporaryHitPoints: 8 }), 5).temporaryHitPoints).toBe(8);
  });
});

describe('rollDeathSaveFor', () => {
  it('Given ein sterbender Charakter, When eine 14 eingetragen wird, Then zählt ein Erfolg', () => {
    expect(rollDeathSaveFor(down(1, 1), 14).deathSaves).toEqual({ successes: 2, failures: 1 });
  });

  it('Given ein sterbender Charakter, When eine natürliche 20 eingetragen wird, Then hat er 1 TP', () => {
    expect(rollDeathSaveFor(down(0, 2), 20).hitPoints).toBe(1);
  });

  it('Given ein stabiler Charakter, When gewürfelt wird, Then wird es abgelehnt', () => {
    expect(() => rollDeathSaveFor(down(3, 0), 12)).toThrow(DeathSaveNotPossibleError);
  });

  it('Given ein Charakter mit TP, When gewürfelt wird, Then wird es abgelehnt', () => {
    expect(() => rollDeathSaveFor(character(), 12)).toThrow(DeathSaveNotPossibleError);
  });

  it('Given ein sterbender Charakter, When eine 21 eingetragen wird, Then wird sie abgelehnt', () => {
    expect(() => rollDeathSaveFor(down(0, 0), 21)).toThrow(InvalidHitPointChangeError);
  });
});

describe('adjustDeathSaves', () => {
  it('Given ein Fehlschlag, When einer dazukommt, Then sind es zwei', () => {
    expect(adjustDeathSaves(down(0, 1), { mark: 'failure', delta: 1 }).deathSaves.failures).toBe(2);
  });

  it('Given kein Erfolg, When einer entfernt wird, Then bleibt es bei 0', () => {
    expect(adjustDeathSaves(down(0, 1), { mark: 'success', delta: -1 }).deathSaves.successes).toBe(0);
  });

  it('Given ein Charakter mit TP, When korrigiert wird, Then wird es abgelehnt', () => {
    expect(() => adjustDeathSaves(character(), { mark: 'success', delta: 1 })).toThrow(DeathSaveNotPossibleError);
  });
});
