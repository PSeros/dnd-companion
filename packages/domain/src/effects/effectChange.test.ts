import { describe, expect, it } from 'vitest';
import { applyStatChanges, type StatChange } from './effectChange';

const speed = (operation: StatChange['operation'], value: number): StatChange => ({
  kind: 'stat',
  stat: 'speed',
  operation,
  value,
});

describe('applyStatChanges', () => {
  it('addiert Boni', () => {
    expect(applyStatChanges(9, [speed('add', 3), speed('add', -1.5)])).toBe(10.5);
  });

  it('halbiert erst nach allen Boni', () => {
    expect(applyStatChanges(9, [speed('multiply', 0.5), speed('add', 3)])).toBe(6);
  });

  it('hebt mit einem Mindestwert nur an, senkt aber nicht', () => {
    expect(applyStatChanges(21, [{ kind: 'stat', stat: 'strength', operation: 'atLeast', value: 19 }])).toBe(21);
  });

  it('setzt einen Festwert über alle anderen Änderungen hinweg', () => {
    expect(applyStatChanges(9, [speed('set', 0), speed('add', 3)])).toBe(0);
  });

  it('Given +2 Stärke bis höchstens 20 auf 19, Then ist Stärke 20', () => {
    expect(applyStatChanges(19, [{ kind: 'stat', stat: 'strength', operation: 'add', value: 2, maximum: 20 }])).toBe(
      20,
    );
  });

  it('Given +2 Stärke bis höchstens 20 auf 21, Then bleibt Stärke 21', () => {
    expect(applyStatChanges(21, [{ kind: 'stat', stat: 'strength', operation: 'add', value: 2, maximum: 20 }])).toBe(
      21,
    );
  });
});
