import { describe, expect, it } from 'vitest';
import { NO_ENTRY_MECHANICS } from './entryMechanics';
import { type ClassTable, classFeaturesOf, classGroupsOf, classTableValue } from './classDescription';
import type { Feature } from './feature';

function aFeature(changes: Partial<Feature>): Feature {
  return {
    id: '2014:x',
    slug: 'x',
    source: 'srd51',
    edition: '2014',
    name: 'Merkmal',
    kind: 'classFeature',
    origin: 'Hexenmeister',
    characterClass: 'warlock',
    species: null,
    level: 1,
    featCategory: null,
    prerequisite: null,
    abilityIncrease: [],
    choice: null,
    effects: [],
    uses: null,
    mechanics: NO_ENTRY_MECHANICS,
    description: '',
    ...changes,
  };
}

const warlock = { key: 'warlock', name: 'Hexenmeister', edition: '2014' } as const;

const features = [
  aFeature({ name: 'Mystisches Arkanum', level: 11 }),
  aFeature({ name: 'Paktmagie', level: 1 }),
  aFeature({ name: 'Qualvoller Strahl', origin: 'Schauerliche Anrufung', level: null }),
  aFeature({ name: 'Segen des Unholds', kind: 'subclassFeature', origin: 'Der Unhold' }),
  aFeature({ name: 'Erwachter Geist', kind: 'subclassFeature', origin: 'Der Große Alte' }),
  aFeature({ name: 'Paktmagie', edition: '2024', level: 1 }),
  aFeature({ name: 'Kampfrausch', origin: 'Barbar', characterClass: 'barbarian' }),
];

describe('classFeaturesOf', () => {
  it('Given Merkmale verschiedener Herkunft, When die Klasse gefragt wird, Then kommen nur ihre eigenen nach Stufe', () => {
    const result = classFeaturesOf(features, warlock);

    expect(result.map((feature) => [feature.name, feature.level])).toEqual([
      ['Paktmagie', 1],
      ['Mystisches Arkanum', 11],
    ]);
  });
});

describe('classGroupsOf', () => {
  it('Given Unterklassen und eine Optionsliste, When gruppiert wird, Then stehen beide getrennt und alphabetisch', () => {
    const result = classGroupsOf(features, warlock);

    expect(result).toEqual({ subclasses: ['Der Große Alte', 'Der Unhold'], optionLists: ['Schauerliche Anrufung'] });
  });
});

describe('classTableValue', () => {
  const table: ClassTable = {
    columns: ['Übungsbonus', 'Kampfrausch-Anzahl', 'Ki-Punkte'],
    rows: [
      ['+2', '2', '−'],
      ['+2', 'Unbegrenzt', '2'],
    ],
  };

  it.each([
    ['Kampfrausch-Anzahl', 1, 2],
    ['Ki-Punkte', 1, 0],
    ['Ki-Punkte', 2, 2],
    ['Kampfrausch-Anzahl', 2, null],
    ['Zaubereipunkte', 1, null],
  ])('Given die Spalte %s, When Stufe %i gelesen wird, Then ist der Wert %s', (column, level, expected) => {
    const value = classTableValue(table, column, level);

    expect(value).toBe(expected);
  });
});
