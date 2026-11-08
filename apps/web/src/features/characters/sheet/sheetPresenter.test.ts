import { type CharacterFeature, type DerivedSheet, type Effect, freshCharacterState } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { effectRows, featureGroupsOf, resourceRows, sheetTabFromParams, slotRows } from './sheetPresenter';

const t = (key: string, values: Record<string, string | number> = {}) => `${key}(${Object.values(values).join('|')})`;

const sheet = {
  resources: [
    { pool: { kind: 'spellSlot', id: 'spellSlot:1', slotLevel: 1, maximum: 4, recharges: [] }, used: 1, remaining: 3 },
    {
      pool: {
        kind: 'feature',
        id: 'arcaneRecovery',
        name: 'Arkane Erholung',
        maximum: 1,
        recharges: [{ on: 'longRest', amount: 'all' }],
      },
      used: 0,
      remaining: 1,
    },
  ],
  hitDice: [{ die: 6, total: 3 }],
} as unknown as DerivedSheet;

describe('sheetTabFromParams', () => {
  it('liest den Reiter aus der URL und fällt sonst auf die Übersicht zurück', () => {
    expect([sheetTabFromParams({ reiter: 'merkmale' }), sheetTabFromParams({ reiter: 'unbekannt' })]).toEqual([
      'features',
      'overview',
    ]);
  });
});

describe('slotRows', () => {
  it('nennt Grad, verbleibende und alle Plätze', () => {
    expect(slotRows(sheet, t)).toEqual([
      { id: 'spellSlot:1', label: 'characters.sheet.slotLevel(1)', remaining: 3, maximum: 4 },
    ]);
  });
});

describe('resourceRows', () => {
  it('führt Merkmal-Ressourcen und die übrigen Trefferwürfel', () => {
    const state = { ...freshCharacterState(20), hitDiceSpent: { 6: 1 } };

    expect(resourceRows(sheet, state, t).map(({ label, remaining, maximum }) => [label, remaining, maximum])).toEqual([
      ['Arkane Erholung', 1, 1],
      ['characters.sheet.hitDice(6)', 2, 3],
    ]);
  });
});

describe('effectRows', () => {
  it('beschreibt Dauer und Konzentration eines fremden Zaubers', () => {
    const bless: Effect = {
      id: 'e1',
      name: 'Segnen',
      source: 'spell',
      changes: [],
      duration: { kind: 'rounds', remaining: 7, total: 10, tickOn: 'endOfTurn', anchorId: 'aldric' },
      concentrationOf: 'aldric',
    };

    expect(effectRows([bless], t)).toEqual([
      { id: 'e1', name: 'Segnen', duration: 'characters.sheet.duration.rounds(7)', concentration: true },
    ]);
  });
});

describe('effectRows bei Zuständen', () => {
  it('nennt einen Zustand übersetzt statt mit seiner Kennung', () => {
    const poisoned: Effect = {
      id: 'z1',
      name: 'poisoned',
      source: 'condition',
      condition: 'poisoned',
      changes: [],
      duration: { kind: 'untilRemoved' },
    };

    expect(effectRows([poisoned], t)[0]?.name).toBe('characters.sheet.conditionNames.poisoned()');
  });
});

describe('featureGroupsOf', () => {
  it('bietet nur Gruppen an, die vorkommen', () => {
    const features = [{ group: 'species' }, { group: 'class' }] as unknown as CharacterFeature[];

    expect(featureGroupsOf(features)).toEqual(['class', 'species']);
  });
});
