import { describe, expect, it } from 'vitest';
import { type EntryMechanics, hasEntryMechanics, NO_ENTRY_MECHANICS } from './entryMechanics';

describe('hasEntryMechanics', () => {
  it('Given den leeren Standard, Then ist keine Mechanik da', () => {
    expect(hasEntryMechanics(NO_ENTRY_MECHANICS)).toBe(false);
  });

  it('Given eine ausgelöste Wirkung, Then ist Mechanik da', () => {
    const mechanics: EntryMechanics = {
      ...NO_ENTRY_MECHANICS,
      actions: [{ kind: 'summon', creatures: ['Eule'], count: 1, exclusive: false }],
    };

    expect(hasEntryMechanics(mechanics)).toBe(true);
  });

  it('Given nur einen gewährten Rettungswurf, Then ist Mechanik da', () => {
    const mechanics: EntryMechanics = {
      ...NO_ENTRY_MECHANICS,
      grants: { spells: [], savingThrows: ['constitution'] },
    };

    expect(hasEntryMechanics(mechanics)).toBe(true);
  });
});
