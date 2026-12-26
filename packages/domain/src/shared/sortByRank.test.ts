import { describe, expect, it } from 'vitest';
import { sortByRank } from './sortByRank';

const byName = (a: string, b: string) => a.localeCompare(b, 'de');

describe('sortByRank', () => {
  it('ordnet nach Rang und bei gleichem Rang nach der zweiten Ordnung', () => {
    const sorted = sortByRank(['Zwerg', 'Bär', 'Elf', 'Adler'], (name) => (name === 'Elf' ? 0 : 1), byName);

    expect(sorted).toEqual(['Elf', 'Adler', 'Bär', 'Zwerg']);
  });

  it('berechnet den Rang je Eintrag nur einmal', () => {
    const ranked: string[] = [];

    sortByRank(
      ['d', 'c', 'b', 'a'],
      (name) => {
        ranked.push(name);
        return 0;
      },
      byName,
    );

    expect(ranked).toEqual(['d', 'c', 'b', 'a']);
  });
});
