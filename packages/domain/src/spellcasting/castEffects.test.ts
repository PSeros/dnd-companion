import { describe, expect, it } from 'vitest';
import { type EntryMechanics, NO_ENTRY_MECHANICS } from '../compendium/entryMechanics';
import type { Monster } from '../compendium/monster';
import {
  assertCastTargets,
  effectOfAction,
  InvalidCastTargetsError,
  maximumTargets,
  summonActionOf,
  summonCandidates,
  targetsOf,
  temporaryHitPointsAmount,
} from './castEffects';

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
  actions: [{ kind: 'summon', creatures: ['Eule'], count: 1, exclusive: false }],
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

describe('effectOfAction', () => {
  const context = { name: 'Segnen', source: 'spell', caster: elaria } as const;

  it('Given Segnen, Then trägt die Wirkung Wirker, Konzentration und zehn Runden am Wirker', () => {
    const effect = effectOfAction(
      {
        kind: 'effect',
        targets: { allies: 3, perSlotAbove: 1 },
        duration: { concentration: true, rounds: 10 },
        changes: [{ kind: 'd20Dice', scope: { test: 'attackRoll' }, dice: '1W4' }],
      },
      context,
    );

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
    const effect = effectOfAction(
      {
        kind: 'effect',
        targets: { allies: 1, perSlotAbove: 0 },
        duration: { concentration: false, rounds: null },
        changes: [],
      },
      { ...context, name: 'Schutz' },
    );

    expect(effect).toEqual({
      name: 'Schutz',
      source: 'spell',
      changes: [],
      duration: { kind: 'untilRemoved' },
      casterName: 'Elaria',
    });
  });
});

describe('summonActionOf', () => {
  it('Given eine Beschwörung, Then wird sie gefunden', () => {
    expect(summonActionOf(SUMMON)).toEqual({ kind: 'summon', creatures: ['Eule'], count: 1, exclusive: false });
  });

  it('Given keine Beschwörung, Then gibt es keine', () => {
    expect(summonActionOf(BLESS)).toBeNull();
  });
});

describe('summonCandidates', () => {
  const owl2014 = { id: '2014:eule', name: 'Eule', edition: '2014' } as Monster;
  const owl2024 = { id: '2024:eule', name: 'Eule', edition: '2024' } as Monster;
  const cat2014 = { id: '2014:katze', name: 'Katze', edition: '2014' } as Monster;

  it('Given Namen, Then werden sie je Regelversion aufgelöst und folgen der Liste', () => {
    const result = summonCandidates([owl2014, owl2024, cat2014], { names: ['Katze', 'Eule'], edition: '2014' });

    expect(result).toEqual([cat2014, owl2014]);
  });

  it('Given ein Name fehlt im Bestiarium, Then fällt er weg', () => {
    expect(summonCandidates([owl2014], { names: ['Greif'], edition: '2014' })).toEqual([]);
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

describe('temporaryHitPointsAmount', () => {
  const sheet = {
    level: 5,
    abilities: { charisma: { score: 16, modifier: 3 } },
  } as unknown as Parameters<typeof temporaryHitPointsAmount>[1];

  it('Given Stufe und Attribut, Then zählen beide', () => {
    expect(temporaryHitPointsAmount({ perLevel: 1, ability: 'charisma' }, sheet)).toBe(8);
  });

  it('Given kein Attribut, Then zählt nur die Stufe', () => {
    expect(temporaryHitPointsAmount({ perLevel: 2, ability: null }, sheet)).toBe(10);
  });
});
