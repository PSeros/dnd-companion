import type { ChoiceDemand, Feature } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { slugOfPick, toggledPick } from './choicePresenter';

const demand = (picks: readonly string[]): ChoiceDemand => ({
  feature: { id: '2014:kaempfer-kampfstil' } as Feature,
  group: 'class',
  choice: {
    source: { kind: 'options', origin: 'Kampfstil', names: null },
    count: { kind: 'fixed', count: 1 },
    swappable: false,
  },
  count: 1,
  picks: picks.map((name) => ({ id: name, name })),
  options: ['Verteidigung', 'Bogenschießen'].map((name) => ({ id: name, name })),
});

describe('toggledPick', () => {
  it('Given einen gewählten Kampfstil, When ein zweiter angeklickt wird, Then bleibt es beim ersten', () => {
    const selection = toggledPick(demand(['Verteidigung']), { id: 'Bogenschießen', name: 'Bogenschießen' });

    expect(selection.picks.map(({ name }) => name)).toEqual(['Verteidigung']);
  });

  it('Given einen gewählten Kampfstil, When er erneut angeklickt wird, Then ist die Wahl aufgehoben', () => {
    const selection = toggledPick(demand(['Verteidigung']), { id: 'Verteidigung', name: 'Verteidigung' });

    expect(selection).toEqual({ featureId: '2014:kaempfer-kampfstil', picks: [] });
  });
});

describe('slugOfPick', () => {
  it('Given eine Kompendium-Kennung, When der Slug gelesen wird, Then ist es der letzte Teil', () => {
    expect(slugOfPick({ id: '2014:teufelssicht', name: 'Teufelssicht' })).toBe('teufelssicht');
  });
});
