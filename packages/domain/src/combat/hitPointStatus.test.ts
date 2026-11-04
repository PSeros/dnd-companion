import { describe, expect, it } from 'vitest';
import { hitPointStatus } from './hitPointStatus';

describe('hitPointStatus', () => {
  it.each([
    [30, 30, 'healthy'],
    [21, 30, 'healthy'],
    [20, 30, 'wounded'],
    [11, 30, 'wounded'],
    [10, 30, 'critical'],
    [1, 30, 'critical'],
    [0, 30, 'down'],
  ] as const)('Given %i von %i TP, When der Zustand bestimmt wird, Then ist er %s', (current, maximum, expected) => {
    expect(hitPointStatus(current, maximum)).toBe(expected);
  });
});
