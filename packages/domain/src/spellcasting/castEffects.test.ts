import { describe, expect, it } from 'vitest';
import { type EntryMechanics, NO_ENTRY_MECHANICS } from '../compendium/entryMechanics';
import { assertCastTargets, effectsOfEntry, InvalidCastTargetsError, maximumTargets, targetsOf } from './castEffects';

const BLESS: EntryMechanics = {
  ...NO_ENTRY_MECHANICS,
  actions: [
    {
      kind: 'effect',
      targets: { allies: 3, perSlotAbove: 1 },
      duration: { concentration: true, rounds: 10 },
      changes: [{ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' }],
    },
  ],
};

const SUMMON: EntryMechanics = {
  ...NO_ENTRY_MECHANICS,
  actions: [{ kind: 'summon', creatures: ['Eule'], count: 1 }],
};

const elaria = { id: 'elaria', name: 'Elaria' };

describe('targetsOf', () => {
  it('Given eine Wirkung mit Zielen, Then stehen ihre Ziele fest', () => {
    expect(targetsOf(BLESS)).toEqual({ allies: 3, perSlotAbove: 1 });
  });

  it('Given nur eine Beschwörung, Then gibt es keine Ziele', () => {
    expect(targetsOf(SUMMON)).toBeNull();
  });
});

describe('maximumTargets', () => {
  const targets = { allies: 3, perSlotAbove: 1 };

  it('Given der Platz des Zaubergrades, Then bleibt es bei der Grundzahl', () => {
    expect(maximumTargets(targets, { spellLevel: 1, slotLevel: 1 })).toBe(3);
  });

  it('Given ein Platz zwei Grade höher, Then kommen zwei Ziele dazu', () => {
    expect(maximumTargets(targets, { spellLevel: 1, slotLevel: 3 })).toBe(5);
  });

  it('Given kein Platz, Then bleibt es bei der Grundzahl', () => {
    expect(maximumTargets(targets, { spellLevel: 1, slotLevel: null })).toBe(3);
  });
});

describe('effectsOfEntry', () => {
  it('Given Segnen, Then trägt die Wirkung Wirker, Konzentration und zehn Runden am Wirker', () => {
    const [effect] = effectsOfEntry({ name: 'Segnen', mechanics: BLESS }, { source: 'spell', caster: elaria });

    expect(effect).toEqual({
      name: 'Segnen',
      source: 'spell',
      changes: [{ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' }],
      duration: { kind: 'rounds', remaining: 10, total: 10, tickOn: 'startOfTurn', anchorId: 'elaria' },
      concentrationOf: 'elaria',
      casterName: 'Elaria',
    });
  });

  it('Given eine Wirkung ohne Runden und Konzentration, Then gilt sie bis zum Beenden und ist an nichts gebunden', () => {
    const mechanics: EntryMechanics = {
      ...NO_ENTRY_MECHANICS,
      actions: [
        {
          kind: 'effect',
          targets: { allies: 1, perSlotAbove: 0 },
          duration: { concentration: false, rounds: null },
          changes: [],
        },
      ],
    };

    const [effect] = effectsOfEntry({ name: 'Schutz', mechanics }, { source: 'spell', caster: elaria });

    expect(effect).toEqual({
      name: 'Schutz',
      source: 'spell',
      changes: [],
      duration: { kind: 'untilRemoved' },
      casterName: 'Elaria',
    });
  });

  it('Given nur eine Beschwörung, Then entsteht keine Wirkung auf einem Ziel', () => {
    expect(effectsOfEntry({ name: 'Vertrauter', mechanics: SUMMON }, { source: 'spell', caster: elaria })).toEqual([]);
  });
});

describe('assertCastTargets', () => {
  const allowed = ['elaria', 'marik'];

  it('Given erlaubte Ziele in der Höchstzahl, Then ist alles in Ordnung', () => {
    expect(() => assertCastTargets(['elaria', 'marik'], { maximum: 2, allowed })).not.toThrow();
  });

  it('Given mehr Ziele als erlaubt, Then wird abgelehnt', () => {
    expect(() => assertCastTargets(['elaria', 'marik'], { maximum: 1, allowed })).toThrow(InvalidCastTargetsError);
  });

  it('Given ein Ziel außerhalb der Auswahl, Then wird abgelehnt', () => {
    expect(() => assertCastTargets(['fremd'], { maximum: 3, allowed })).toThrow(InvalidCastTargetsError);
  });

  it('Given dasselbe Ziel zweimal, Then wird abgelehnt', () => {
    expect(() => assertCastTargets(['elaria', 'elaria'], { maximum: 3, allowed })).toThrow(InvalidCastTargetsError);
  });
});
