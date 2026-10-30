import { describe, expect, it } from 'vitest';
import { parseSpellChange } from './spellChangeSchema';
import { parseStateChange } from './stateChangeSchema';

describe('parseStateChange', () => {
  it('Given ein Zauber mit Platz, When geprüft wird, Then kommt er unverändert durch', () => {
    expect(parseStateChange({ kind: 'castSpell', spellId: 'srd51:licht', poolId: 'spellSlot:1' })).toEqual({
      kind: 'castSpell',
      spellId: 'srd51:licht',
      poolId: 'spellSlot:1',
    });
  });

  it.each([
    { kind: 'spendResource', poolId: 'barbarian.rage', amount: 0 },
    { kind: 'regainResource', poolId: '', amount: 1 },
    { kind: 'castSpell', spellId: 'srd51:licht' },
    { kind: 'endConcentration', extra: true },
    { kind: 'longRest' },
  ])('Given %o, When geprüft wird, Then wird es abgelehnt', (input) => {
    expect(parseStateChange(input)).toBeNull();
  });
});

describe('parseSpellChange', () => {
  it('Given eine Vorbereitung, When geprüft wird, Then kommt sie unverändert durch', () => {
    expect(
      parseSpellChange({ kind: 'setPrepared', spellId: 'srd51:licht', className: 'Magier', prepared: true }),
    ).toEqual({ kind: 'setPrepared', spellId: 'srd51:licht', className: 'Magier', prepared: true });
  });

  it.each([
    { kind: 'learn', spellId: 'srd51:licht' },
    { kind: 'setPrepared', spellId: 'srd51:licht', className: 'Magier', prepared: 'ja' },
    { kind: 'forgetAll', className: 'Magier' },
  ])('Given %o, When geprüft wird, Then wird es abgelehnt', (input) => {
    expect(parseSpellChange(input)).toBeNull();
  });
});
