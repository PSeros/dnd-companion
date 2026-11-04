import { describe, expect, it } from 'vitest';
import { parseWildShapeChange } from './wildShapeChangeSchema';

describe('parseWildShapeChange', () => {
  it('Given ein Verwandeln-Kommando, When es geprüft wird, Then kommt es unverändert durch', () => {
    expect(parseWildShapeChange({ kind: 'transform', formId: '2014:wolf' })).toEqual({
      kind: 'transform',
      formId: '2014:wolf',
    });
  });

  it('Given ein Kommando mit fremdem Feld, When es geprüft wird, Then wird es abgelehnt', () => {
    expect(parseWildShapeChange({ kind: 'revert', hitPoints: 99 })).toBeNull();
  });
});
