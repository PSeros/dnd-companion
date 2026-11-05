import type { EncounterFoeRow, EncounterRow } from '@dnd/application';
import { aMonster } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import {
  adjustmentOf,
  allHaveInitiative,
  foeGroups,
  hitPointBar,
  parseInitiative,
  parseWholeNumber,
} from './encounterPresenter';

function aFoe(id: string, groupId: string, initiative: number | null = 3): EncounterFoeRow {
  return {
    kind: 'foe',
    id,
    groupId,
    name: id,
    initiative,
    monster: aMonster({ name: 'Goblin' }),
    hitPoints: { current: 7, maximum: 7, temporary: 0 },
    conditions: [],
    hidden: false,
    defeated: false,
  };
}

describe('hitPointBar', () => {
  it('zeigt volle TP in der hohen Farbe', () => {
    expect(hitPointBar(10, 10)).toEqual({ percent: 100, color: 'bg-hp-high' });
  });

  it('wird bei einem Drittel rot', () => {
    expect(hitPointBar(3, 10)).toEqual({ percent: 30, color: 'bg-hp-low' });
  });

  it('zeigt 0 TP als leeren Balken', () => {
    expect(hitPointBar(0, 10)).toEqual({ percent: 0, color: 'bg-border' });
  });
});

describe('foeGroups', () => {
  it('fasst Gegner einer Gruppe zusammen', () => {
    const rows: EncounterRow[] = [aFoe('a', 'goblins'), aFoe('b', 'ork'), aFoe('c', 'goblins')];

    expect(foeGroups(rows).map(({ groupId, foes }) => [groupId, foes.length])).toEqual([
      ['goblins', 2],
      ['ork', 1],
    ]);
  });
});

describe('allHaveInitiative', () => {
  it('ist falsch, solange einer fehlt', () => {
    expect(allHaveInitiative([aFoe('a', 'g'), aFoe('b', 'g', null)])).toBe(false);
  });

  it('ist ohne Teilnehmer falsch', () => {
    expect(allHaveInitiative([])).toBe(false);
  });
});

describe('adjustmentOf', () => {
  it('übernimmt die Werte des Wertekastens', () => {
    const adjustment = adjustmentOf(aMonster({ name: 'Goblin', armorClass: 15, hitPoints: 7 }));

    expect([adjustment.name, adjustment.armorClass, adjustment.hitPoints]).toEqual(['Goblin', 15, 7]);
  });
});

describe('parseInitiative', () => {
  it.each([
    ['14', 14],
    [' 7 ', 7],
    ['-1', -1],
    ['−2', -2],
  ])('liest %s', (text, value) => {
    expect(parseInitiative(text)).toBe(value);
  });

  it.each(['', 'abc', '1.5', '100'])('lehnt %s ab', (text) => {
    expect(parseInitiative(text)).toBeNull();
  });
});

describe('parseWholeNumber', () => {
  it('liest eine ganze Zahl', () => {
    expect(parseWholeNumber('12', 3)).toBe(12);
  });

  it('fällt bei leerer Eingabe zurück', () => {
    expect(parseWholeNumber(' ', 3)).toBe(3);
  });
});
