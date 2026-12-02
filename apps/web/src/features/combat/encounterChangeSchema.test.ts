import { describe, expect, it } from 'vitest';
import { parseEncounterChange, parseInitiativeValue } from './encounterChangeSchema';

const ID = '123e4567-e89b-42d3-a456-426614174000';

describe('parseEncounterChange', () => {
  it('nimmt Sammelschaden an', () => {
    expect(parseEncounterChange({ kind: 'damage', ids: [ID, ID], amount: 8 })).toEqual({
      kind: 'damage',
      ids: [ID, ID],
      amount: 8,
    });
  });

  it('nimmt eine Erschöpfungsstufe weniger an', () => {
    expect(parseEncounterChange({ kind: 'exhaustion', ids: [ID], delta: -1 })).toEqual({
      kind: 'exhaustion',
      ids: [ID],
      delta: -1,
    });
  });

  it('nimmt das Weiterschalten an', () => {
    expect(parseEncounterChange({ kind: 'next' })).toEqual({ kind: 'next' });
  });

  it.each([
    ['ohne Ziel', { kind: 'damage', ids: [], amount: 8 }],
    ['ohne Betrag', { kind: 'damage', ids: [ID], amount: 0 }],
    ['mit fremden Feldern', { kind: 'next', round: 9 }],
    ['mit unbekannter Art', { kind: 'delete' }],
    ['mit zu vielen Gegnern', { kind: 'addFoes', monsterId: 'a', count: 21, initiative: null }],
    ['mit ungültiger Kennung', { kind: 'remove', ids: ['abc'] }],
    ['mit zwei Erschöpfungsstufen auf einmal', { kind: 'exhaustion', ids: [ID], delta: 2 }],
  ])('lehnt ein Kommando %s ab', (_, input) => {
    expect(parseEncounterChange(input)).toBeNull();
  });
});

describe('parseInitiativeValue', () => {
  it('nimmt auch negative Würfe an', () => {
    expect(parseInitiativeValue(-1)).toBe(-1);
  });

  it('lehnt Text ab', () => {
    expect(parseInitiativeValue('14')).toBeNull();
  });
});
