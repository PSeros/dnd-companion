import { describe, expect, it } from 'vitest';
import { parseSpellChange } from './spellChangeSchema';
import { parseStateChange } from './stateChangeSchema';

describe('parseStateChange', () => {
  it('Given ein Zauber mit Zielen, When geprüft wird, Then bleiben die Ziele erhalten', () => {
    expect(parseStateChange({ kind: 'castSpell', spellId: '2014:segnen', poolId: null, targetIds: ['a'] })).toEqual({
      kind: 'castSpell',
      spellId: '2014:segnen',
      poolId: null,
      targetIds: ['a'],
    });
  });

  it('Given Heilung und Beschwörung, When geprüft wird, Then bleiben Betrag und Kreatur erhalten', () => {
    const change = {
      kind: 'castSpell',
      spellId: '2014:x',
      poolId: null,
      healing: 5,
      summon: { creatureId: '2014:eule', count: 1 },
    };

    expect(parseStateChange(change)).toEqual(change);
  });

  it('Given Wahl, Zustand und temporäre TP, When geprüft wird, Then bleiben alle erhalten', () => {
    const change = {
      kind: 'castSpell',
      spellId: '2014:x',
      poolId: null,
      targetIds: ['a'],
      temporaryHitPoints: 7,
      variant: 'Kälte',
      condition: 'poisoned',
    };

    expect(parseStateChange(change)).toEqual(change);
  });

  it('Given Erschöpfung als zu beendender Zustand, When geprüft wird, Then wird abgelehnt', () => {
    expect(
      parseStateChange({ kind: 'castSpell', spellId: '2014:x', poolId: null, condition: 'exhaustion' }),
    ).toBeNull();
  });

  it('Given ein Zustand, When geprüft wird, Then bleibt er erhalten', () => {
    expect(parseStateChange({ kind: 'addCondition', condition: 'poisoned' })).toEqual({
      kind: 'addCondition',
      condition: 'poisoned',
    });
  });

  it('Given Erschöpfung als Zustand, When geprüft wird, Then wird abgelehnt', () => {
    expect(parseStateChange({ kind: 'addCondition', condition: 'exhaustion' })).toBeNull();
  });

  it('Given zwei Erschöpfungsstufen weniger, When geprüft wird, Then bleibt das Delta erhalten', () => {
    expect(parseStateChange({ kind: 'exhaustion', delta: -2 })).toEqual({ kind: 'exhaustion', delta: -2 });
  });

  it('Given sieben Erschöpfungsstufen auf einmal, When geprüft wird, Then wird abgelehnt', () => {
    expect(parseStateChange({ kind: 'exhaustion', delta: 7 })).toBeNull();
  });

  it('Given keine Änderung der Erschöpfung, When geprüft wird, Then wird abgelehnt', () => {
    expect(parseStateChange({ kind: 'exhaustion', delta: 0 })).toBeNull();
  });

  it('nimmt Inspiration an', () => {
    expect(parseStateChange({ kind: 'inspiration', active: true })).toEqual({ kind: 'inspiration', active: true });
  });

  it('Given null Heilung, When geprüft wird, Then wird abgelehnt', () => {
    expect(parseStateChange({ kind: 'castSpell', spellId: '2014:x', poolId: null, healing: 0 })).toBeNull();
  });

  it('Given ein Merkmal wird ausgelöst, When geprüft wird, Then bleiben die Ziele erhalten', () => {
    const change = { kind: 'useFeature', featureId: 'f', targetIds: ['a'] };

    expect(parseStateChange(change)).toEqual(change);
  });

  it('Given ein Schalter, When geprüft wird, Then kommt er unverändert durch', () => {
    const change = { kind: 'toggleFeature', featureId: 'f', toggleIndex: 0 };

    expect(parseStateChange(change)).toEqual(change);
  });

  it('Given das Ende einer Wirkung, When geprüft wird, Then kommt es unverändert durch', () => {
    expect(parseStateChange({ kind: 'endEffect', effectId: 'e1' })).toEqual({ kind: 'endEffect', effectId: 'e1' });
  });

  it('Given eine selbst gebaute Wirkung, When geprüft wird, Then wird sie abgelehnt', () => {
    expect(parseStateChange({ kind: 'applyEffect', effect: { name: 'Allmacht' } })).toBeNull();
  });

  it('Given ein Zauber mit Platz, When geprüft wird, Then kommt er unverändert durch', () => {
    expect(parseStateChange({ kind: 'castSpell', spellId: '2014:licht', poolId: 'spellSlot:1' })).toEqual({
      kind: 'castSpell',
      spellId: '2014:licht',
      poolId: 'spellSlot:1',
    });
  });

  it.each([
    { kind: 'spendResource', poolId: 'barbarian.rage', amount: 0 },
    { kind: 'regainResource', poolId: '', amount: 1 },
    { kind: 'castSpell', spellId: '2014:licht' },
    { kind: 'endConcentration', extra: true },
    { kind: 'longRest', extra: true },
    { kind: 'damage', amount: 0 },
    { kind: 'deathSave', natural: 21 },
    { kind: 'adjustDeathSaves', mark: 'success', delta: 2 },
    { kind: 'shortRest', hitDice: [{ die: 7, rolled: 3 }] },
  ])('Given %o, When geprüft wird, Then wird es abgelehnt', (input) => {
    expect(parseStateChange(input)).toBeNull();
  });
});

describe('parseStateChange für Gegenstände', () => {
  const entryId = '0b6c1a52-8f3e-4c1d-9a7b-2e5f4d3c2b1a';

  it('Given Wunden heilen aus einem Stab auf Grad 2, When geprüft wird, Then kommt es unverändert durch', () => {
    const change = { kind: 'useItem', entryId, power: 'Wunden heilen', level: 2, targetIds: ['a'], healing: 7 };

    expect(parseStateChange(change)).toEqual(change);
  });

  it('Given eine lange Rast mit eingetipptem Morgengrauen-Wurf, When geprüft wird, Then kommt sie unverändert durch', () => {
    const change = { kind: 'longRest', recharges: [{ entryId, rolled: 5 }] };

    expect(parseStateChange(change)).toEqual(change);
  });

  it('Given ein Gegenstand ohne gültige Kennung, When geprüft wird, Then wird abgelehnt', () => {
    expect(parseStateChange({ kind: 'toggleItem', entryId: 'x', toggleIndex: 0 })).toBeNull();
  });
});

describe('parseStateChange für TP und Rasten', () => {
  it('Given eine kurze Rast mit eingetipptem W8, When geprüft wird, Then kommt sie unverändert durch', () => {
    expect(parseStateChange({ kind: 'shortRest', hitDice: [{ die: 8, rolled: 5 }] })).toEqual({
      kind: 'shortRest',
      hitDice: [{ die: 8, rolled: 5 }],
    });
  });
});

describe('parseSpellChange', () => {
  it('Given eine Vorbereitung, When geprüft wird, Then kommt sie unverändert durch', () => {
    expect(
      parseSpellChange({ kind: 'setPrepared', spellId: '2014:licht', className: 'Magier', prepared: true }),
    ).toEqual({ kind: 'setPrepared', spellId: '2014:licht', className: 'Magier', prepared: true });
  });

  it.each([
    { kind: 'learn', spellId: '2014:licht' },
    { kind: 'setPrepared', spellId: '2014:licht', className: 'Magier', prepared: 'ja' },
    { kind: 'forgetAll', className: 'Magier' },
  ])('Given %o, When geprüft wird, Then wird es abgelehnt', (input) => {
    expect(parseSpellChange(input)).toBeNull();
  });
});
