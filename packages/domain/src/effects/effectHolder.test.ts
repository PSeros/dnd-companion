import { describe, expect, it } from 'vitest';
import { type CharacterState, freshCharacterState } from '../character/characterState';
import {
  addEffect,
  concentrationEnded,
  endEffect,
  afterTurnBoundaries,
  toggleEffect,
  withoutConcentrationEffects,
} from './effectHolder';
import type { Effect } from './effect';

const untilRemoved = (id: string, overrides: Partial<Effect> = {}): Effect => ({
  id,
  name: id,
  source: 'spell',
  changes: [],
  duration: { kind: 'untilRemoved' },
  ...overrides,
});

const forRounds = (id: string, remaining: number): Effect =>
  untilRemoved(id, { duration: { kind: 'rounds', remaining, total: 10, tickOn: 'startOfTurn', anchorId: 'elaria' } });

const withEffects = (...effects: Effect[]): CharacterState => ({ ...freshCharacterState(20), effects });
const idsOf = (state: CharacterState) => state.effects.map((effect) => effect.id);

describe('addEffect', () => {
  it('Given einen Effekt auf dem Bogen, When ein zweiter gesetzt wird, Then stehen beide darauf', () => {
    const result = addEffect(withEffects(untilRemoved('segnen')), untilRemoved('schild'));

    expect(idsOf(result)).toEqual(['segnen', 'schild']);
  });
});

describe('endEffect', () => {
  it('Given zwei Effekte, When einer beendet wird, Then bleibt der andere', () => {
    const result = endEffect(withEffects(untilRemoved('segnen'), untilRemoved('schild')), 'segnen');

    expect(idsOf(result)).toEqual(['schild']);
  });

  it('Given einen schon abgelaufenen Effekt, When er beendet wird, Then ändert sich nichts', () => {
    const result = endEffect(withEffects(untilRemoved('schild')), 'segnen');

    expect(idsOf(result)).toEqual(['schild']);
  });
});

describe('withoutConcentrationEffects', () => {
  it('Given Effekte zweier Wirker, When die Konzentration des einen endet, Then bleibt die Wirkung des anderen', () => {
    const state = withEffects(
      untilRemoved('segnen', { concentrationOf: 'elaria' }),
      untilRemoved('hast', { concentrationOf: 'marik' }),
      untilRemoved('rüstung'),
    );

    const result = withoutConcentrationEffects(state, 'elaria');

    expect(idsOf(result)).toEqual(['hast', 'rüstung']);
  });

  it('Given keine gebundene Wirkung, When die Konzentration endet, Then bleibt der Träger dasselbe Objekt', () => {
    const state = withEffects(untilRemoved('rüstung'));

    expect(withoutConcentrationEffects(state, 'elaria')).toBe(state);
  });
});

describe('concentrationEnded', () => {
  const on = (spell: string | null): CharacterState => ({ ...freshCharacterState(20), concentratingOn: spell });

  it('Given eine Konzentration, When sie endet, Then gilt sie als beendet', () => {
    expect(concentrationEnded(on('Segnen'), on(null))).toBe(true);
  });

  it('Given eine Konzentration, When ein anderer Zauber sie ablöst, Then gilt sie als beendet', () => {
    expect(concentrationEnded(on('Segnen'), on('Hast'))).toBe(true);
  });

  it('Given keine Konzentration, When eine beginnt, Then ist keine beendet', () => {
    expect(concentrationEnded(on(null), on('Segnen'))).toBe(false);
  });

  it('Given eine Konzentration, When sie bleibt, Then ist sie nicht beendet', () => {
    expect(concentrationEnded(on('Segnen'), on('Segnen'))).toBe(false);
  });
});

describe('afterTurnBoundaries', () => {
  const startOfElaria = [{ anchorId: 'elaria', boundary: 'startOfTurn' }] as const;

  it('Given eine Wirkung am Anker, When seine Zuggrenze kommt, Then läuft sie eine Runde kürzer', () => {
    const result = afterTurnBoundaries(withEffects(forRounds('segnen', 10)), startOfElaria);

    expect(result.effects).toEqual([forRounds('segnen', 9)]);
  });

  it('Given die letzte Runde, When die Zuggrenze kommt, Then endet die Wirkung', () => {
    const result = afterTurnBoundaries(withEffects(forRounds('segnen', 1)), startOfElaria);

    expect(result.effects).toEqual([]);
  });

  it('Given keine passende Wirkung, When die Zuggrenze kommt, Then bleibt der Spielstand dasselbe Objekt', () => {
    const state = withEffects(untilRemoved('rüstung'));

    const result = afterTurnBoundaries(state, startOfElaria);

    expect(result).toBe(state);
  });
});

describe('toggleEffect', () => {
  it('Given der Schalter ist aus, When er umgelegt wird, Then steht die Wirkung auf dem Bogen', () => {
    const result = toggleEffect(withEffects(), untilRemoved('schalter'));

    expect(idsOf(result)).toEqual(['schalter']);
  });

  it('Given der Schalter ist an, When er umgelegt wird, Then ist die Wirkung weg', () => {
    const result = toggleEffect(
      withEffects(untilRemoved('schalter'), untilRemoved('rüstung')),
      untilRemoved('schalter'),
    );

    expect(idsOf(result)).toEqual(['rüstung']);
  });
});
