import { describe, expect, it } from 'vitest';
import type { Monster } from '../compendium/monster';
import { InvalidHitPointChangeError } from '../combat/characterHitPoints';
import {
  type Companion,
  CompanionError,
  companionsAfterLongRest,
  companionStatusOf,
  damageCompanion,
  grantCompanionTemporaryHitPoints,
  healCompanion,
  MAX_COMPANIONS,
  MAX_FAVORITE_CREATURES,
  newCompanions,
  updateCompanion,
  withAddedCompanions,
  withFavoriteCreature,
  withoutCreature,
  withoutFavoriteCreature,
} from './companion';

const WOLF = { id: '2014:wolf', name: 'Wolf', hitPoints: 11 } as unknown as Monster;
const OWL = { id: '2014:eule', name: 'Eule', hitPoints: 1 } as unknown as Monster;

function wolf(overrides: Partial<Companion> = {}): Companion {
  const [companion] = newCompanions(WOLF, ['c1']);
  if (companion === undefined) {
    throw new Error('Testaufbau: kein Gefährte');
  }
  return { ...companion, ...overrides };
}

function wounded(current: number, temporary = 0): Companion {
  return wolf({ hitPoints: { current, maximum: 11, temporary } });
}

describe('newCompanions', () => {
  it('übernimmt die TP des Wertekastens als volles Maximum', () => {
    expect(wolf().hitPoints).toEqual({ current: 11, maximum: 11, temporary: 0 });
  });

  it('nennt ein einzelnes Wesen wie die Kreatur', () => {
    expect(wolf().name).toBe('Wolf');
  });

  it('nummeriert mehrere Wesen derselben Kreatur', () => {
    const companions = newCompanions(WOLF, ['c1', 'c2']);

    expect(companions.map(({ name }) => name)).toEqual(['Wolf 1', 'Wolf 2']);
  });

  it('lehnt einen Ruf ohne Wesen ab', () => {
    expect(() => newCompanions(WOLF, [])).toThrow(CompanionError);
  });
});

describe('withAddedCompanions', () => {
  it('lehnt mehr Gefährten als die Obergrenze ab', () => {
    const full = Array.from({ length: MAX_COMPANIONS }, (_, index) => wolf({ id: `c${index}` }));

    expect(() => withAddedCompanions(full, [wolf({ id: 'neu' })])).toThrow(CompanionError);
  });
});

describe('updateCompanion', () => {
  it('lehnt eine unbekannte Kennung ab', () => {
    const update = () => updateCompanion([wolf()], { id: 'fremd', update: (companion) => companion });

    expect(update).toThrow(CompanionError);
  });
});

describe('withoutCreature', () => {
  it('schickt alle Wesen einer Kreatur weg und lässt andere da', () => {
    const [owl] = newCompanions(OWL, ['c3']);
    const companions = [...newCompanions(WOLF, ['c1', 'c2']), ...(owl === undefined ? [] : [owl])];

    expect(withoutCreature(companions, WOLF.id).map(({ id }) => id)).toEqual(['c3']);
  });
});

describe('Trefferpunkte', () => {
  it('zieht Schaden zuerst von temporären TP ab', () => {
    expect(damageCompanion(wounded(7, 3), 4).hitPoints).toEqual({ current: 6, maximum: 11, temporary: 0 });
  });

  it('heilt nicht über das Maximum', () => {
    expect(healCompanion(wounded(10), 5).hitPoints.current).toBe(11);
  });

  it('gewährt temporäre TP', () => {
    expect(grantCompanionTemporaryHitPoints(wolf(), 3).hitPoints.temporary).toBe(3);
  });

  it('lehnt einen Betrag unter 1 ab', () => {
    expect(() => damageCompanion(wolf(), 0)).toThrow(InvalidHitPointChangeError);
  });
});

describe('companionsAfterLongRest', () => {
  it('heilt anwesende Wesen vollständig und nimmt temporäre TP', () => {
    const [rested] = companionsAfterLongRest([wounded(2, 3)]);

    expect(rested?.hitPoints).toEqual({ current: 11, maximum: 11, temporary: 0 });
  });
});

describe('companionStatusOf', () => {
  it('nennt ein Wesen mit 0 TP gefallen', () => {
    expect(companionStatusOf(wounded(0))).toBe('fallen');
  });

  it('nennt ein Wesen mit TP aktiv', () => {
    expect(companionStatusOf(wolf())).toBe('active');
  });
});

describe('Favoriten', () => {
  it('merkt sich dieselbe Kreatur nur einmal', () => {
    expect(withFavoriteCreature(['2014:wolf'], '2014:wolf')).toEqual(['2014:wolf']);
  });

  it('lehnt mehr Favoriten als die Obergrenze ab', () => {
    const full = Array.from({ length: MAX_FAVORITE_CREATURES }, (_, index) => `kreatur-${index}`);

    expect(() => withFavoriteCreature(full, '2014:wolf')).toThrow(CompanionError);
  });

  it('vergisst eine Kreatur wieder', () => {
    expect(withoutFavoriteCreature(['2014:wolf', '2014:eule'], '2014:wolf')).toEqual(['2014:eule']);
  });
});
