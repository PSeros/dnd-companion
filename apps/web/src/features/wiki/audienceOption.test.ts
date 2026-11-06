import { describe, expect, it } from 'vitest';
import { audienceFromOption, audienceOptionOf, audienceOptions } from './audienceOption';

describe('audienceOptionOf', () => {
  it('erkennt „Privat + SL“ an genau der Spielleitung', () => {
    expect(audienceOptionOf({ visibility: 'selected_users', sharedWith: ['gm'] }, 'gm')).toBe('private_with_gm');
  });

  it('bleibt bei „Ausgewählte“, wenn weitere Personen dabei sind', () => {
    expect(audienceOptionOf({ visibility: 'selected_users', sharedWith: ['gm', 'lyra'] }, 'gm')).toBe('selected_users');
  });

  it('übernimmt alles andere unverändert', () => {
    expect(audienceOptionOf({ visibility: 'party', sharedWith: [] }, 'gm')).toBe('party');
  });
});

describe('audienceFromOption', () => {
  it('macht aus „Privat + SL“ die Auswahl der Spielleitung', () => {
    expect(audienceFromOption('private_with_gm', { sharedWith: ['lyra'], gmUserId: 'gm' })).toEqual({
      visibility: 'selected_users',
      sharedWith: ['gm'],
    });
  });

  it('behält bei „Ausgewählte“ die Personen', () => {
    expect(audienceFromOption('selected_users', { sharedWith: ['lyra'], gmUserId: 'gm' })).toEqual({
      visibility: 'selected_users',
      sharedWith: ['lyra'],
    });
  });

  it('vergisst sonst die Personen', () => {
    expect(audienceFromOption('private', { sharedWith: ['lyra'], gmUserId: 'gm' })).toEqual({
      visibility: 'private',
      sharedWith: [],
    });
  });
});

describe('audienceOptions', () => {
  it('bietet Mitspielern „Privat + SL“ an', () => {
    expect(audienceOptions('gm')).toEqual(['party', 'private', 'private_with_gm', 'selected_users']);
  });

  it('bietet der Spielleitung nur drei an', () => {
    expect(audienceOptions(null)).toEqual(['party', 'private', 'selected_users']);
  });
});
