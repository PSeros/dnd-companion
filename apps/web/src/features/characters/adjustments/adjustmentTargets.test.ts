import { describe, expect, it } from 'vitest';
import { adjustmentChangeOf, adjustmentText } from './adjustmentTargets';

const t = (key: string) => key.split('.').at(-1) ?? key;

describe('adjustmentChangeOf', () => {
  it('Given Initiative +2, When umgewandelt wird, Then ist es ein Bonus auf den Initiativewurf', () => {
    expect(adjustmentChangeOf('initiative', 2)).toEqual({ kind: 'd20Bonus', scope: { test: 'initiative' }, amount: 2 });
  });

  it('Given RK −1, When beschrieben wird, Then steht das Minuszeichen dabei', () => {
    expect(adjustmentText(adjustmentChangeOf('armorClass', -1), t)).toBe('armorClass −1');
  });
});
