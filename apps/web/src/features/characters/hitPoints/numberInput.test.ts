import { describe, expect, it } from 'vitest';
import { parseAmount, parseRoll } from './numberInput';

describe('parseAmount', () => {
  it.each([
    ['12', 12],
    [' 7 ', 7],
    ['0', null],
    ['-3', null],
    ['2,5', null],
    ['', null],
    ['1001', null],
  ] as const)('Given „%s“, When gelesen wird, Then ist der Betrag %s', (text, expected) => {
    expect(parseAmount(text)).toBe(expected);
  });
});

describe('parseRoll', () => {
  it.each([
    ['20', 20, 20],
    ['21', 20, null],
    ['8', 8, 8],
    ['9', 8, null],
  ] as const)('Given „%s“ auf einem W%i, When gelesen wird, Then ist der Wurf %s', (text, sides, expected) => {
    expect(parseRoll(text, sides)).toBe(expected);
  });
});
