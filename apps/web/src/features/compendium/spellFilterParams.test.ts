import { describe, expect, it } from 'vitest';
import { spellFilterFromParams, spellFilterToParams } from './spellFilterParams';

describe('spellFilterFromParams', () => {
  it('liest Suche, Mehrfachauswahl und Schalter aus der URL', () => {
    const filter = spellFilterFromParams({
      q: 'feuer',
      grad: ['0', '3'],
      schule: 'evocation',
      klasse: ['wizard', 'sorcerer'],
      ritual: '1',
      konzentration: '1',
    });

    expect(filter).toEqual({
      query: 'feuer',
      levels: [0, 3],
      schools: ['evocation'],
      classes: ['wizard', 'sorcerer'],
      ritual: true,
      concentration: true,
    });
  });

  it('ignoriert ungültige Werte statt zu scheitern', () => {
    expect(spellFilterFromParams({ grad: ['12', 'x'], schule: 'kochkunst', klasse: 'bauer', ritual: 'ja' })).toEqual(
      {},
    );
  });
});

describe('spellFilterToParams', () => {
  it('schreibt nur gesetzte Kriterien in die URL', () => {
    const params = spellFilterToParams({ query: ' feuer ', levels: [3], ritual: true });

    expect(params.toString()).toBe('q=feuer&grad=3&ritual=1');
  });
});
