import { describe, expect, it } from 'vitest';
import { durationAmountOf, maximumAmount, remainingDurationOf, roundsOf } from './durations';

describe('durationAmountOf', () => {
  it.each([
    [600, { amount: 1, unit: 'hours' }],
    [100, { amount: 10, unit: 'minutes' }],
    [15, { amount: 15, unit: 'rounds' }],
  ])('Given %i Runden, Then ist das %o', (rounds, expected) => {
    expect(durationAmountOf(rounds)).toEqual(expected);
  });
});

describe('roundsOf', () => {
  it('Given 10 Minuten, Then sind es 100 Runden', () => {
    expect(roundsOf({ amount: 10, unit: 'minutes' })).toBe(100);
  });
});

describe('maximumAmount', () => {
  it('Given Stunden, Then gehen höchstens 24', () => {
    expect(maximumAmount('hours')).toBe(24);
  });
});

describe('remainingDurationOf', () => {
  it.each([
    [7, { unit: 'rounds', count: 7 }],
    [95, { unit: 'minutes', count: 10 }],
    [650, { unit: 'hours', count: 1, minutes: 5 }],
  ])('Given noch %i Runden, Then steht da %o', (rounds, expected) => {
    expect(remainingDurationOf(rounds)).toEqual(expected);
  });
});
