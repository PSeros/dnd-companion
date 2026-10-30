import { describe, expect, it } from 'vitest';
import { parseCoinBooking } from './coinInput';

describe('parseCoinBooking', () => {
  it.each([
    ['−12 GM', { direction: 'pay', amount: { coin: 'gp', amount: 12 } }],
    ['-12 gm', { direction: 'pay', amount: { coin: 'gp', amount: 12 } }],
    ['+30 SM', { direction: 'add', amount: { coin: 'sp', amount: 30 } }],
    ['5pm', { direction: 'add', amount: { coin: 'pp', amount: 5 } }],
    ['1.000 KM', { direction: 'add', amount: { coin: 'cp', amount: 1000 } }],
  ])('Given „%s“, When gelesen wird, Then ist es %o', (text, expected) => {
    expect(parseCoinBooking(text)).toEqual(expected);
  });

  it.each(['', 'zwölf GM', '12', '12 Taler', '0 GM'])(
    'Given „%s“, When gelesen wird, Then ist es keine Buchung',
    (text) => {
      expect(parseCoinBooking(text)).toBeNull();
    },
  );
});
