import { type Monster, newCompanions } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { companionIconOf, companionMedallions, hitPointRingOf } from './companionPresenter';

const WOLF = {
  id: '2014:wolf',
  name: 'Wolf',
  type: 'beast',
  speeds: { walk: 12 },
  hitPoints: 11,
} as unknown as Monster;
const OWL = { ...WOLF, id: '2014:eule', name: 'Eule', speeds: { walk: 1.5, fly: 18 }, hitPoints: 1 } as Monster;

describe('companionIconOf', () => {
  it('Given ein fliegendes Tier, When das Zeichen gewählt wird, Then ist es ein Vogel', () => {
    expect(companionIconOf(OWL)).toBe('bird');
  });

  it('Given ein Untoter, When das Zeichen gewählt wird, Then ist es ein Totenkopf', () => {
    expect(companionIconOf({ type: 'undead', speeds: { walk: 9 } })).toBe('skull');
  });
});

describe('hitPointRingOf', () => {
  it('Given 7 von 11 TP und 3 temporäre, When der Ring entsteht, Then teilen sich beide die Länge', () => {
    const ring = hitPointRingOf({ current: 7, maximum: 11, temporary: 3 });

    expect([ring.current, ring.temporary]).toEqual([50, 21]);
  });
});

describe('companionMedallions', () => {
  it('Given zwei Wölfe und eine Eule, When die Medaillons entstehen, Then gibt es eines je Kreatur', () => {
    const companions = [...newCompanions(WOLF, ['c1', 'c2']), ...newCompanions(OWL, ['c3'])];

    const medallions = companionMedallions(companions);

    expect(medallions.map(({ key, members }) => [key, members.length])).toEqual([
      ['2014:wolf', 2],
      ['2014:eule', 1],
    ]);
  });

  it('Given ein gefallener von zwei Wölfen, When das Medaillon entsteht, Then ist es noch aktiv', () => {
    const [first, second] = newCompanions(WOLF, ['c1', 'c2']);
    if (first === undefined || second === undefined) {
      throw new Error('Testaufbau: keine Gefährten');
    }
    const fallen = { ...second, hitPoints: { ...second.hitPoints, current: 0 } };

    const [medallion] = companionMedallions([first, fallen]);

    expect([medallion?.ring.current, medallion?.status]).toEqual([50, 'active']);
  });
});
