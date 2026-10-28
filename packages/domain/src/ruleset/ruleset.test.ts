import { describe, expect, it } from 'vitest';
import { InvalidExhaustionLevelError } from './exhaustion';
import { rulesetFor } from './rulesetFor';

const ruleset2014 = rulesetFor('2014');
const ruleset2024 = rulesetFor('2024');

describe('rulesetFor', () => {
  it.each(['2014', '2024'] as const)('liefert das Ruleset der Regelversion %s', (edition) => {
    expect(rulesetFor(edition).edition).toBe(edition);
  });
});

describe('Zauberwirkerstufe', () => {
  it('nutzt bei nur einer zaubernden Klasse deren eigene Tabelle', () => {
    expect(ruleset2014.casterLevel([{ progression: 'full', level: 5 }])).toBe(5);
  });

  it('gibt einem Paladin der 1. Stufe 2014 noch keine Zauberplätze', () => {
    expect(ruleset2014.casterLevel([{ progression: 'half', level: 1 }])).toBe(0);
  });

  it('gibt einem Paladin der 1. Stufe 2024 bereits Zauberplätze', () => {
    expect(ruleset2024.casterLevel([{ progression: 'half', level: 1 }])).toBe(1);
  });

  it('rundet die eigene Tabelle eines Halbzauberers 2014 auf (Paladin 3 = Stufe 2)', () => {
    expect(ruleset2014.casterLevel([{ progression: 'half', level: 3 }])).toBe(2);
  });

  it('lässt Drittelzauberer erst ab Stufe 3 zaubern', () => {
    expect(ruleset2024.casterLevel([{ progression: 'third', level: 2 }])).toBe(0);
  });

  it('zählt Paktmagie nicht zur Zauberwirkerstufe', () => {
    const classes = [
      { progression: 'pact', level: 5 },
      { progression: 'full', level: 3 },
    ] as const;

    expect(ruleset2014.casterLevel(classes)).toBe(3);
  });

  it('rundet bei Klassenkombinationen 2014 ab (Waldläufer 3 / Magier 3 = 4)', () => {
    const classes = [
      { progression: 'half', level: 3 },
      { progression: 'full', level: 3 },
    ] as const;

    expect(ruleset2014.casterLevel(classes)).toBe(4);
  });

  it('rundet bei Klassenkombinationen 2024 auf (Waldläufer 3 / Zauberer 3 = 5)', () => {
    const classes = [
      { progression: 'half', level: 3 },
      { progression: 'full', level: 3 },
    ] as const;

    expect(ruleset2024.casterLevel(classes)).toBe(5);
  });

  it('nutzt 2014 die eigene Tabelle, solange die zweite Klasse noch nicht zaubert (Paladin 1 / Magier 3)', () => {
    const classes = [
      { progression: 'half', level: 1 },
      { progression: 'full', level: 3 },
    ] as const;

    expect(ruleset2014.casterLevel(classes)).toBe(3);
  });
});

describe('Trefferwürfel nach einer langen Rast', () => {
  it.each([
    [1, 1],
    [5, 2],
    [8, 4],
  ])('2014: von %i Trefferwürfeln kommen %i zurück', (total, expected) => {
    expect(ruleset2014.hitDiceRegainedOnLongRest(total)).toBe(expected);
  });

  it('2024: alle Trefferwürfel kommen zurück', () => {
    expect(ruleset2024.hitDiceRegainedOnLongRest(5)).toBe(5);
  });
});

describe('Konzentrationsrettungswurf-SG', () => {
  it.each([
    [7, 10],
    [21, 10],
    [23, 11],
    [80, 40],
  ])('2014: %i Schaden ergibt SG %i', (damage, expected) => {
    expect(ruleset2014.concentrationSaveDc(damage)).toBe(expected);
  });

  it('2024: der SG ist höchstens 30', () => {
    expect(ruleset2024.concentrationSaveDc(80)).toBe(30);
  });
});

describe('Erschöpfung', () => {
  it('2014: Stufe 1 gibt Nachteil bei Attributswürfen', () => {
    expect(ruleset2014.exhaustionChanges(1)).toEqual([
      { kind: 'rollMode', scope: { test: 'abilityCheck' }, mode: 'disadvantage' },
    ]);
  });

  it('2014: Stufe 4 halbiert zusätzlich das Trefferpunktemaximum', () => {
    expect(ruleset2014.exhaustionChanges(4)).toContainEqual({
      kind: 'stat',
      stat: 'hitPointMaximum',
      operation: 'multiply',
      value: 0.5,
    });
  });

  it('2024: jede Stufe gibt −2 auf W20-Prüfungen und −1,5 m Bewegungsrate', () => {
    expect(ruleset2024.exhaustionChanges(3)).toEqual([
      { kind: 'd20Bonus', scope: {}, amount: -6 },
      { kind: 'stat', stat: 'speed', operation: 'add', value: -4.5 },
    ]);
  });

  it('hat ohne Erschöpfung keine Wirkung', () => {
    expect(ruleset2024.exhaustionChanges(0)).toEqual([]);
  });

  it('lehnt Stufen über 6 ab', () => {
    expect(() => ruleset2014.exhaustionChanges(7)).toThrow(InvalidExhaustionLevelError);
  });
});

describe('Zustände', () => {
  it('2014: Betäubt setzt die Bewegungsrate auf 0', () => {
    expect(ruleset2014.conditionChanges('stunned')).toContainEqual({
      kind: 'stat',
      stat: 'speed',
      operation: 'set',
      value: 0,
    });
  });

  it('2024: Betäubt lässt die Bewegungsrate unverändert', () => {
    expect(ruleset2024.conditionChanges('stunned')).not.toContainEqual({
      kind: 'stat',
      stat: 'speed',
      operation: 'set',
      value: 0,
    });
  });

  it('2024: Unsichtbare würfeln Initiative im Vorteil', () => {
    expect(ruleset2024.conditionChanges('invisible')).toContainEqual({
      kind: 'rollMode',
      scope: { test: 'initiative' },
      mode: 'advantage',
    });
  });

  it('2014: Gelähmte scheitern automatisch bei Geschicklichkeitsrettungswürfen', () => {
    expect(ruleset2014.conditionChanges('paralyzed')).toContainEqual({
      kind: 'autoFail',
      scope: { test: 'savingThrow', ability: 'dexterity' },
    });
  });
});
