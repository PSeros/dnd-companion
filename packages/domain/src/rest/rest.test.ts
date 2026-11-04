import { describe, expect, it } from 'vitest';
import { type CharacterState, freshCharacterState } from '../character/characterState';
import { rulesetFor } from '../ruleset/rulesetFor';
import {
  finishLongRest,
  finishShortRest,
  type RestContext,
  RestNotPossibleError,
  spendHitDie,
  spendRolledHitDie,
} from './rest';

const context2014: RestContext = {
  ruleset: rulesetFor('2014'),
  resources: [
    { kind: 'spellSlot', id: 'spellSlot:1', slotLevel: 1, maximum: 4, recharges: [{ on: 'longRest', amount: 'all' }] },
    { kind: 'pactMagic', id: 'pactMagic', slotLevel: 1, maximum: 1, recharges: [{ on: 'shortRest', amount: 'all' }] },
  ],
  hitDice: [{ die: 8, total: 6 }],
  hitPointMaximum: 40,
};

const wounded = (changes: Partial<CharacterState> = {}): CharacterState => ({
  ...freshCharacterState(40),
  hitPoints: 12,
  temporaryHitPoints: 3,
  resourcesUsed: { 'spellSlot:1': 3, pactMagic: 1 },
  hitDiceSpent: { 8: 5 },
  exhaustion: 2,
  ...changes,
});

describe('finishShortRest', () => {
  it('lädt Paktplätze auf, aber keine Zauberplätze', () => {
    const { state } = finishShortRest(wounded(), context2014);

    expect(state.resourcesUsed).toEqual({ 'spellSlot:1': 3, pactMagic: 0 });
  });

  it('heilt keine Trefferpunkte von selbst', () => {
    const { summary } = finishShortRest(wounded(), context2014);

    expect(summary.hitPointsRegained).toBe(0);
  });

  it('beendet Effekte, die bis zur kurzen Rast dauern', () => {
    const effect = {
      id: 'e',
      name: 'Zweite Luft',
      source: 'feature',
      changes: [],
      duration: { kind: 'untilRest', rest: 'shortRest' },
    } as const;

    const { state } = finishShortRest(wounded({ effects: [effect] }), context2014);

    expect(state.effects).toEqual([]);
  });
});

describe('finishLongRest', () => {
  it('stellt alle Trefferpunkte wieder her und entfernt temporäre TP', () => {
    const { state } = finishLongRest(wounded(), context2014);

    expect([state.hitPoints, state.temporaryHitPoints]).toEqual([40, 0]);
  });

  it('lädt alle Zauberplätze auf', () => {
    const { state } = finishLongRest(wounded(), context2014);

    expect(state.resourcesUsed).toEqual({ 'spellSlot:1': 0, pactMagic: 0 });
  });

  it('gibt 2014 die Hälfte der Trefferwürfel zurück', () => {
    const { state } = finishLongRest(wounded(), context2014);

    expect(state.hitDiceSpent).toEqual({ 8: 2 });
  });

  it('gibt 2024 alle Trefferwürfel zurück', () => {
    const { state } = finishLongRest(wounded(), { ...context2014, ruleset: rulesetFor('2024') });

    expect(state.hitDiceSpent).toEqual({ 8: 0 });
  });

  it('senkt die Erschöpfung um eine Stufe', () => {
    const { state } = finishLongRest(wounded(), context2014);

    expect(state.exhaustion).toBe(1);
  });

  it('fasst zusammen, was zurückgesetzt wurde', () => {
    const { summary } = finishLongRest(wounded(), context2014);

    expect(summary).toEqual({
      hitPointsRegained: 28,
      resourcesRestored: [
        { poolId: 'spellSlot:1', amount: 3 },
        { poolId: 'pactMagic', amount: 1 },
      ],
      hitDiceRegained: [{ die: 8, amount: 3 }],
      exhaustionRemoved: 1,
      effectsEnded: [],
    });
  });

  it('ist bei 0 Trefferpunkten nicht möglich', () => {
    expect(() => finishLongRest(wounded({ hitPoints: 0 }), context2014)).toThrow(RestNotPossibleError);
  });
});

describe('spendHitDie', () => {
  it('heilt um Würfelergebnis plus KON-Modifikator', () => {
    const { state } = spendHitDie(wounded(), { die: 8, constitutionModifier: 2, context: context2014 }, () => 5);

    expect(state.hitPoints).toBe(19);
  });

  it('heilt bei negativem Modifikator nie negativ', () => {
    const { healed } = spendHitDie(wounded(), { die: 8, constitutionModifier: -2, context: context2014 }, () => 1);

    expect(healed).toBe(0);
  });

  it('heilt nicht über das Trefferpunktemaximum', () => {
    const { state } = spendHitDie(
      wounded({ hitPoints: 38 }),
      { die: 8, constitutionModifier: 2, context: context2014 },
      () => 8,
    );

    expect(state.hitPoints).toBe(40);
  });

  it('verbraucht den Trefferwürfel', () => {
    const { state } = spendHitDie(wounded(), { die: 8, constitutionModifier: 2, context: context2014 }, () => 5);

    expect(state.hitDiceSpent).toEqual({ 8: 6 });
  });

  it('ist ohne übrige Trefferwürfel nicht möglich', () => {
    const spending = { die: 8, constitutionModifier: 2, context: context2014 } as const;

    expect(() => spendHitDie(wounded({ hitDiceSpent: { 8: 6 } }), spending, () => 5)).toThrow(RestNotPossibleError);
  });
});

describe('spendRolledHitDie', () => {
  const spending = { die: 8, constitutionModifier: 2, context: context2014 } as const;

  it('Given ein eingetippter Wurf, When der Trefferwürfel ausgegeben wird, Then heilt Wurf + KON', () => {
    expect(spendRolledHitDie(wounded(), spending, 6).healed).toBe(8);
  });

  it('Given eine 9 auf einem W8, When der Trefferwürfel ausgegeben wird, Then wird sie abgelehnt', () => {
    expect(() => spendRolledHitDie(wounded(), spending, 9)).toThrow(RestNotPossibleError);
  });
});
