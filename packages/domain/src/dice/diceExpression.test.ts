import { describe, expect, it } from 'vitest';
import {
  criticalHitDice,
  formatDiceExpression,
  InvalidDiceExpressionError,
  parseDiceExpression,
} from './diceExpression';

describe('parseDiceExpression', () => {
  it('liest Würfel mit Modifikator in deutscher Schreibweise', () => {
    const expression = parseDiceExpression('2W6+3');

    expect(expression.terms).toEqual([
      { kind: 'dice', sign: 1, count: 2, sides: 6 },
      { kind: 'modifier', value: 3 },
    ]);
  });

  it('akzeptiert die englische Schreibweise, Leerzeichen und eine fehlende Anzahl', () => {
    const expression = parseDiceExpression(' d20 - 1 ');

    expect(expression.terms).toEqual([
      { kind: 'dice', sign: 1, count: 1, sides: 20 },
      { kind: 'modifier', value: -1 },
    ]);
  });

  it('liest „die höchsten n behalten“ (4W6, der niedrigste fällt weg)', () => {
    const expression = parseDiceExpression('4W6kh3');

    expect(expression.terms).toEqual([
      { kind: 'dice', sign: 1, count: 4, sides: 6, keep: { which: 'highest', count: 3 } },
    ]);
  });

  it('liest mehrere Würfelgruppen mit Vorzeichen', () => {
    const expression = parseDiceExpression('1W8+2W6-1W4');

    expect(expression.terms).toEqual([
      { kind: 'dice', sign: 1, count: 1, sides: 8 },
      { kind: 'dice', sign: 1, count: 2, sides: 6 },
      { kind: 'dice', sign: -1, count: 1, sides: 4 },
    ]);
  });

  it.each(['', 'W', '2W', '3+', 'Feuerball', '2W6++1', '0W6', '2W0', '4W6kh5', '101W6', '1W1001'])(
    'lehnt „%s“ ab',
    (text) => {
      expect(() => parseDiceExpression(text)).toThrow(InvalidDiceExpressionError);
    },
  );
});

describe('formatDiceExpression', () => {
  it('schreibt Ausdrücke in deutscher Kurzform', () => {
    const text = formatDiceExpression(parseDiceExpression('d20 + 2d6kl1 - 3 + 1d4'));

    expect(text).toBe('1W20+2W6kl1-3+1W4');
  });
});

describe('criticalHitDice', () => {
  it('verdoppelt bei einem kritischen Treffer nur die Würfel, nicht den Modifikator', () => {
    const critical = criticalHitDice(parseDiceExpression('2W6+3'));

    expect(formatDiceExpression(critical)).toBe('4W6+3');
  });
});
