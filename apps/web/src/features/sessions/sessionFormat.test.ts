import { describe, expect, it } from 'vitest';
import { formatPlayedOn } from './sessionFormat';

describe('formatPlayedOn', () => {
  it('schreibt das Datum deutsch', () => {
    expect(formatPlayedOn('2026-10-02')).toBe('02.10.2026');
  });
});
