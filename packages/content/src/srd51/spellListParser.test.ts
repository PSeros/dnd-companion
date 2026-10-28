import { describe, expect, it } from 'vitest';
import { parseSpellLists } from './spellListParser';

describe('parseSpellLists', () => {
  it('ordnet jedem Zauber alle Klassen zu, deren Liste ihn enthält', () => {
    const lines = [
      'Zauberlisten',
      'Zauber des Barden',
      'Zaubertricks (0. Grad)',
      'Licht',
      '1. Grad',
      '',
      'Heilendes Wort',
      'Zauber des Klerikers',
      'Zaubertricks (0. Grad)',
      'Licht',
      '1. Grad',
      'Heilendes Wort',
      'Segnen',
    ];

    const classes = parseSpellLists(lines);

    expect(Object.fromEntries(classes)).toEqual({
      Licht: ['bard', 'cleric'],
      'Heilendes Wort': ['bard', 'cleric'],
      Segnen: ['cleric'],
    });
  });
});
