import { describe, expect, it } from 'vitest';
import { matchesSearch, normalizeSearchText } from './searchText';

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

  it('findet nichts, wenn ein Suchwort fehlt', () => {
    expect(matchesSearch('Feuerball', 'feuer eis')).toBe(false);
  });

  it('passt bei leerer Suche immer', () => {
    expect(matchesSearch('Feuerball', '   ')).toBe(true);
  });
});
