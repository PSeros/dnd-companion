import { describe, expect, it } from 'vitest';
import { itemFilterFromParams, itemFilterToParams } from './itemFilterParams';

describe('itemFilterParams', () => {
  it('Given ein Filter, When er in die URL und zurück geht, Then bleibt er gleich', () => {
    const filter = {
      query: 'ring',
      edition: '2014',
      categories: ['ring', 'wand'],
      magic: true,
      attunement: true,
    } as const;

    expect(itemFilterFromParams(Object.fromEntries(groupParams(itemFilterToParams(filter))))).toEqual(filter);
  });

  it('Given unbekannte Werte, When sie gelesen werden, Then fallen sie weg', () => {
    expect(itemFilterFromParams({ art: ['ring', 'raumschiff'], magie: 'vielleicht' })).toEqual({
      categories: ['ring'],
    });
  });
});

function groupParams(params: URLSearchParams): [string, string[]][] {
  const grouped = new Map<string, string[]>();
  params.forEach((value, key) => grouped.set(key, [...(grouped.get(key) ?? []), value]));
  return [...grouped];
}
