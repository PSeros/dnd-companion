import { describe, expect, it } from 'vitest';
import { monsterFilterFromParams, monsterFilterToParams } from './monsterFilterParams';

describe('monsterFilterParams', () => {
  it('Given ein Filter, When er in die URL und zurück geht, Then bleibt er gleich', () => {
    const filter = {
      query: 'wolf',
      edition: '2014',
      types: ['beast', 'monstrosity'],
      sizes: ['medium'],
      movements: ['walkOnly', 'hover'],
      minChallenge: 0.25,
      maxChallenge: 2,
    } as const;

    expect(monsterFilterFromParams(Object.fromEntries(groupParams(monsterFilterToParams(filter))))).toEqual(filter);
  });

  it('Given einen Herausforderungsgrad als Bruch, When er in die URL geht, Then steht er wie im Regelwerk', () => {
    expect(monsterFilterToParams({ maxChallenge: 0.5 }).toString()).toBe('hg-bis=1%2F2');
  });

  it('Given unbekannte Werte, When sie gelesen werden, Then fallen sie weg', () => {
    expect(
      monsterFilterFromParams({ typ: ['beast', 'raumschiff'], bewegung: ['swim', 'teleport'], 'hg-ab': 'viel' }),
    ).toEqual({ types: ['beast'], movements: ['swim'] });
  });
});

function groupParams(params: URLSearchParams): [string, string[]][] {
  const grouped = new Map<string, string[]>();
  params.forEach((value, key) => grouped.set(key, [...(grouped.get(key) ?? []), value]));
  return [...grouped];
}
