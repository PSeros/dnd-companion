import { describe, expect, it } from 'vitest';
import { matchesSearch, normalizeSearchText, searchRank } from './searchText';

describe('normalizeSearchText', () => {
  it('ignoriert Groß-/Kleinschreibung, Umlaute, ß und überflüssigen Leerraum', () => {
    expect(normalizeSearchText('  Äußerlichkeiten  ')).toBe('ausserlichkeiten');
    expect(normalizeSearchText('Wort der Macht: Töten')).toBe('wort der macht: toten');
  });
});

describe('matchesSearch', () => {
  it.each([
    ['Feuerball', 'feuer'],
    ['Äußerlichkeiten', 'ausser'],
    ['Äußerlichkeiten', 'äuß'],
    ['Spätzündender Feuerball', 'ball'],
    ['Wort der Macht: Töten', 'macht toten'],
  ])('findet %s bei Suche nach "%s"', (name, query) => {
    expect(matchesSearch(name, query)).toBe(true);
  });

  it('nimmt ein Suchwort mit Umlaut wörtlich', () => {
    expect(matchesSearch('Barbar', 'Bär')).toBe(false);
  });

  it('nimmt nur das Suchwort mit Umlaut wörtlich, die anderen nicht', () => {
    expect(matchesSearch('Riesiger Höhlenbär', 'hohlen bär')).toBe(true);
  });

  it('findet nichts, wenn ein Suchwort fehlt', () => {
    expect(matchesSearch('Feuerball', 'feuer eis')).toBe(false);
  });

  it('passt bei leerer Suche immer', () => {
    expect(matchesSearch('Feuerball', '   ')).toBe(true);
  });
});

describe('searchRank', () => {
  it.each([
    ['Bärenfell', 'bär', 0],
    ['Ausdauer des Bären', 'Bär', 1],
    ['Braunbär', 'Bär', 2],
    ['Barbar', 'Bär', 3],
    ['Der Barde', 'Bär', 4],
    ['Unsichtbarkeit', 'Bär', 5],
    ['Wort der Macht: Töten', 'macht toten', 5],
  ])('bewertet %s bei Suche nach "%s" mit %i', (name, query, rank) => {
    expect(searchRank(name, query)).toBe(rank);
  });
});
