import type { EncounterFoeRow, EncounterRow } from '@dnd/application';
import type { Effect } from '@dnd/domain';
import { aMonster } from '@dnd/testing';
import { describe, expect, it } from 'vitest';
import {
  allHaveInitiative,
  foeGroups,
  foesWaitForInitiative,
  hitPointBar,
  initiativeRollText,
  initiativeTotal,
  parseInitiative,
  rowConditions,
  rowEffects,
  rowExhaustion,
  shownRowOf,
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
    number: 1,
    individualInitiative: false,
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

describe('foesWaitForInitiative', () => {
  it('ist wahr, solange einem Gegner die Initiative fehlt', () => {
    expect(foesWaitForInitiative([aFoe('a', 'g'), aFoe('b', 'h', null)])).toBe(true);
  });

  it('ist falsch, wenn alle Gegner Initiative haben', () => {
    expect(foesWaitForInitiative([aFoe('a', 'g'), aFoe('b', 'h')])).toBe(false);
  });
});

describe('initiativeTotal', () => {
  it('Given Bonus +3, When eine 14 gewürfelt wird, Then ist die Initiative 17', () => {
    expect(initiativeTotal('14', 3)).toBe(17);
  });

  it('Given Bonus −2, When eine 1 gewürfelt wird, Then ist die Initiative negativ', () => {
    expect(initiativeTotal('1', -2)).toBe(-1);
  });

  it('Given kein berechenbarer Bogen, When eine 14 eingetippt wird, Then gilt sie als Gesamtwert', () => {
    expect(initiativeTotal('14', null)).toBe(14);
  });

  it('Given ein leeres Feld, Then gibt es keine Initiative', () => {
    expect(initiativeTotal('', 3)).toBeNull();
  });
});

describe('initiativeRollText', () => {
  it('Given Initiative 17 mit Bonus +3, Then steht der Wurf 14 im Feld', () => {
    expect(initiativeRollText(17, 3)).toBe('14');
  });

  it('Given noch keine Initiative, Then bleibt das Feld leer', () => {
    expect(initiativeRollText(null, 3)).toBe('');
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

describe('shownRowOf', () => {
  const companion = {
    kind: 'companion' as const,
    id: 'wolf',
    name: 'Wolf',
    monster: aMonster({ name: 'Wolf' }),
    hitPoints: { current: 11, maximum: 11, temporary: 0 },
  };
  const hero = { kind: 'hero', id: 'held', companions: [companion] } as unknown as EncounterRow;

  it('Given die Kennung eines Gefährten, When die Zeile gesucht wird, Then ist es der Gefährte', () => {
    expect(shownRowOf([hero], 'wolf')).toBe(companion);
  });

  it('Given eine unbekannte Kennung, When die Zeile gesucht wird, Then ist es die erste Zeile', () => {
    expect(shownRowOf([hero], 'fremd')).toBe(hero);
  });
});

describe('rowConditions', () => {
  it('Given ein bekannter Zustand, When die Zeile ihn zeigt, Then trägt er sein eigenes Zeichen', () => {
    expect(rowConditions([{ name: 'Vergiftet', key: 'poisoned' }])).toEqual([
      { key: 'Vergiftet', text: 'Vergiftet', icon: 'poisoned' },
    ]);
  });

  it('Given ein Zustand ohne Regeltext, When die Zeile ihn zeigt, Then trägt er das allgemeine Zeichen', () => {
    expect(rowConditions([{ name: 'Verflucht', key: null }])).toEqual([
      { key: 'Verflucht', text: 'Verflucht', icon: 'custom' },
    ]);
  });
});

describe('rowExhaustion', () => {
  const t = (key: string, values: Record<string, string | number> = {}) => `${key}(${Object.values(values).join('|')})`;

  it('Given Stufe 2, When die Zeile sie zeigt, Then steht sie mit dem Zeichen der Erschöpfung da', () => {
    expect(rowExhaustion(2, t)).toEqual([
      { key: 'exhaustion', text: 'characters.sheet.exhaustion(2)', icon: 'exhaustion' },
    ]);
  });

  it('Given keine Erschöpfung, When die Zeile gebaut wird, Then steht nichts da', () => {
    expect(rowExhaustion(0, t)).toEqual([]);
  });
});

describe('rowEffects', () => {
  const t = (key: string, values: Record<string, string | number> = {}) => `${key}(${Object.values(values).join('|')})`;
  const anEffect = (changes: Partial<Effect> = {}): Effect => ({
    id: 'e1',
    name: 'Segnen',
    source: 'spell',
    changes: [],
    duration: { kind: 'untilRemoved' },
    ...changes,
  });

  it('Given eine Wirkung mit Runden, When die Zeile sie zeigt, Then steht nur der Rest dabei', () => {
    const duration = { kind: 'rounds', remaining: 8, total: 10, tickOn: 'startOfTurn', anchorId: 'a' } as const;

    expect(rowEffects([anEffect({ duration })], t)).toEqual([
      { key: 'e1', text: 'combat.effectRounds(Segnen|8)', icon: 'spell' },
    ]);
  });

  it('Given eine Wirkung ohne Runden, When die Zeile sie zeigt, Then steht nur ihr Name da', () => {
    expect(rowEffects([anEffect()], t)).toEqual([{ key: 'e1', text: 'Segnen', icon: 'spell' }]);
  });
});
