import { describe, expect, it } from 'vitest';
import {
  type Effect,
  type EffectDuration,
  effectsAfterConcentrationEnds,
  effectsAfterRest,
  effectsAfterTemporaryHitPoints,
  effectsAfterTurnBoundary,
} from './effect';

function anEffect(id: string, duration: EffectDuration, overrides: Partial<Effect> = {}): Effect {
  return { id, name: id, source: 'spell', changes: [], duration, ...overrides };
}

const rounds = (remaining: number, anchorId = 'marik'): EffectDuration => ({
  kind: 'rounds',
  remaining,
  total: 10,
  tickOn: 'startOfTurn',
  anchorId,
});

describe('effectsAfterTurnBoundary', () => {
  it('zählt Effekte des Ankers um eine Runde herunter', () => {
    const { active } = effectsAfterTurnBoundary([anEffect('segnen', rounds(10))], {
      anchorId: 'marik',
      boundary: 'startOfTurn',
    });

    expect(active.map((effect) => effect.duration)).toEqual([rounds(9)]);
  });

  it('lässt einen Effekt mit der letzten Runde ablaufen', () => {
    const { expired } = effectsAfterTurnBoundary([anEffect('schild', rounds(1))], {
      anchorId: 'marik',
      boundary: 'startOfTurn',
    });

    expect(expired.map((effect) => effect.id)).toEqual(['schild']);
  });

  it('ignoriert Züge anderer Kampfteilnehmer und andere Zuggrenzen', () => {
    const effects = [anEffect('segnen', rounds(3)), anEffect('hast', rounds(3, 'goblin'))];

    const { active } = effectsAfterTurnBoundary(effects, { anchorId: 'goblin', boundary: 'endOfTurn' });

    expect(active).toEqual(effects);
  });
});

describe('effectsAfterRest', () => {
  const effects = [
    anEffect('kurz', { kind: 'untilRest', rest: 'shortRest' }),
    anEffect('lang', { kind: 'untilRest', rest: 'longRest' }),
    anEffect('dauerhaft', { kind: 'untilRemoved' }),
  ];

  it('beendet nach einer kurzen Rast nur Effekte bis zur kurzen Rast', () => {
    const { expired } = effectsAfterRest(effects, 'shortRest');

    expect(expired.map((effect) => effect.id)).toEqual(['kurz']);
  });

  it('beendet nach einer langen Rast auch Effekte bis zur kurzen Rast', () => {
    const { expired } = effectsAfterRest(effects, 'longRest');

    expect(expired.map((effect) => effect.id)).toEqual(['kurz', 'lang']);
  });
});

describe('effectsAfterConcentrationEnds', () => {
  it('beendet alle Effekte, die an der Konzentration der Kreatur hängen', () => {
    const effects = [
      anEffect('segnen', rounds(10), { concentrationOf: 'kleriker' }),
      anEffect('hast', rounds(10), { concentrationOf: 'magier' }),
    ];

    const { active } = effectsAfterConcentrationEnds(effects, 'kleriker');

    expect(active.map((effect) => effect.id)).toEqual(['hast']);
  });
});

describe('effectsAfterTemporaryHitPoints', () => {
  const armor = anEffect('agathys', { kind: 'untilRemoved' }, { endsWithTemporaryHitPoints: true });
  const blessing = anEffect('segnen', { kind: 'untilRemoved' });

  it('Given keine temporären TP mehr, Then endet nur die gebundene Wirkung', () => {
    const { active, expired } = effectsAfterTemporaryHitPoints([armor, blessing], 0);

    expect([active.map(({ id }) => id), expired.map(({ id }) => id)]).toEqual([['segnen'], ['agathys']]);
  });

  it('Given noch temporäre TP, Then bleibt alles', () => {
    expect(effectsAfterTemporaryHitPoints([armor], 3).expired).toEqual([]);
  });
});
