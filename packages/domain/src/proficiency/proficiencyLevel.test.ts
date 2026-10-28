import { describe, expect, it } from 'vitest';
import { proficiencyContribution } from './proficiencyLevel';

describe('proficiencyContribution', () => {
  it.each([
    ['none', 3, 0],
    ['half', 2, 1],
    ['half', 3, 1],
    ['proficient', 3, 3],
    ['expertise', 3, 6],
  ] as const)('%s bei Übungsbonus +%i ergibt +%i', (level, bonus, expected) => {
    expect(proficiencyContribution(level, bonus)).toBe(expected);
  });
});
