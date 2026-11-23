import { describe, expect, it } from 'vitest';
import { EMPTY_MECHANICS_DRAFT, NEW_ACTIONS } from './mechanicsDraft';
import { durationText, mechanicsSummary, targetsText } from './mechanicsSummary';

const t = (key: string, values: Record<string, string | number> = {}) => `${key}(${Object.values(values).join('|')})`;
const CONTEXT = { owner: 'spell', poolName: (id: string) => id } as const;

describe('targetsText', () => {
  it('nennt mehr Ziele je höherem Grad', () => {
    expect(targetsText({ allies: 3, perSlotAbove: 1 }, t)).toBe(
      'homebrew.mechanics.summary.perSlot(homebrew.mechanics.summary.allies(3)|1)',
    );
  });

  it('nennt bei „Selbst“ nur den Wirkenden', () => {
    expect(targetsText({ allies: 1, perSlotAbove: 0, self: true }, t)).toBe('homebrew.mechanics.summary.self()');
  });
});

describe('durationText', () => {
  it('hängt die Konzentration an die Dauer und nennt 10 Runden 1 Minute', () => {
    expect(durationText({ concentration: true, rounds: 10 }, t)).toBe(
      'homebrew.mechanics.summary.concentration(homebrew.mechanics.summary.minutes(1))',
    );
  });

  it('bleibt bei Runden, wenn sie nicht in Minuten aufgehen', () => {
    expect(durationText({ concentration: false, rounds: 15 }, t)).toBe('homebrew.mechanics.summary.rounds(15)');
  });

  it('endet ohne Runden mit der langen Rast', () => {
    expect(durationText({ concentration: false, rounds: null, endsOnRest: 'longRest' }, t)).toBe(
      'homebrew.mechanics.summary.untilLongRest()',
    );
  });
});

describe('mechanicsSummary', () => {
  it('Given ein leerer Baukasten, Then gibt es nichts zu zeigen', () => {
    expect(mechanicsSummary(EMPTY_MECHANICS_DRAFT, CONTEXT, t)).toEqual([]);
  });

  it('Given eine Heilung beim Wirken, Then steht sie unter „Beim Wirken“', () => {
    const sections = mechanicsSummary({ ...EMPTY_MECHANICS_DRAFT, actions: [NEW_ACTIONS.heal] }, CONTEXT, t);

    expect(sections).toEqual([
      {
        title: 'homebrew.mechanics.summary.onCast()',
        lines: ['homebrew.mechanics.summary.allies(1)', 'homebrew.mechanics.summary.healEntered()'],
      },
    ]);
  });
});
