import { describe, expect, it } from 'vitest';
import { parseCompanionChange } from './companionChangeSchema';

describe('parseCompanionChange', () => {
  it('Given ein Schaden-Kommando, When es geprüft wird, Then kommt es unverändert durch', () => {
    const change = parseCompanionChange({ kind: 'damage', companionId: 'c1', amount: 5 });

    expect(change).toEqual({ kind: 'damage', companionId: 'c1', amount: 5 });
  });

  it('Given das Ende einer Wirkung, When es geprüft wird, Then kommt es unverändert durch', () => {
    const change = parseCompanionChange({ kind: 'endEffect', companionId: 'c1', effectId: 'e1' });

    expect(change).toEqual({ kind: 'endEffect', companionId: 'c1', effectId: 'e1' });
  });

  it('Given ein Ruf nach 21 Wesen, When er geprüft wird, Then wird er abgelehnt', () => {
    const change = parseCompanionChange({ kind: 'call', creatureId: '2014:wolf', count: 21, bonded: false });

    expect(change).toBeNull();
  });

  it('Given ein Kommando mit fremdem Feld, When es geprüft wird, Then wird es abgelehnt', () => {
    const change = parseCompanionChange({ kind: 'dismiss', creatureId: '2014:wolf', hitPoints: 99 });

    expect(change).toBeNull();
  });
});
