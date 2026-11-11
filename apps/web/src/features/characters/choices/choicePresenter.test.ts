import type { ChoiceDemand, Feature } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import { pickLabel, shownOptions, slugOfPick, toggledPick } from './choicePresenter';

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
  widerOptions: ['Verteidigung', 'Bogenschießen', 'Schutz'].map((name) => ({ id: name, name })),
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

describe('shownOptions', () => {
  it('Given „Auch andere“ aus, Then stehen nur die Kampfstile der Liste da', () => {
    expect(shownOptions(demand([]), false).map(({ name }) => name)).toEqual(['Verteidigung', 'Bogenschießen']);
  });

  it('Given „Auch andere“ an, Then steht auch ein Kampfstil außerhalb der Liste da', () => {
    expect(shownOptions(demand([]), true).map(({ name }) => name)).toEqual(['Verteidigung', 'Bogenschießen', 'Schutz']);
  });

  it('Given ein Kampfstil außerhalb der Liste ist gewählt, When „Auch andere“ aus ist, Then bleibt er sichtbar', () => {
    expect(shownOptions(demand(['Schutz']), false).map(({ name }) => name)).toEqual([
      'Verteidigung',
      'Bogenschießen',
      'Schutz',
    ]);
  });
});

describe('pickLabel', () => {
  const t = (key: string) => `${key}()`;

  it('Given eine Rettungswurf-Wahl, Then heißt der Pick wie das Attribut', () => {
    expect(pickLabel({ kind: 'savingThrows', from: null }, { id: 'constitution', name: 'constitution' }, t)).toBe(
      'attributes.constitution()',
    );
  });

  it('Given eine Option, Then heißt der Pick wie der Eintrag', () => {
    const source = { kind: 'options', origin: 'Kampfstil', names: null } as const;

    expect(pickLabel(source, { id: '2014:verteidigung', name: 'Verteidigung' }, t)).toBe('Verteidigung');
  });
});
