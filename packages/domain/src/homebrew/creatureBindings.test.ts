import { describe, expect, it } from 'vitest';
import type { Edition } from '../campaign/edition';
import { type EntryAction, NO_ENTRY_MECHANICS } from '../compendium/entryMechanics';
import { summonActionOf, summonMaximum } from '../spellcasting/castEffects';
import { type BoundCreature, withBoundCreatures } from './creatureBindings';

const STRIDER: BoundCreature = {
  creatureId: 'homebrew:1',
  edition: '2014',
  kind: 'spell',
  name: 'Tiere beschwören',
};
const CONJURE: EntryAction = {
  kind: 'summon',
  creatures: [],
  count: 1,
  exclusive: false,
  byChallenge: { types: ['beast'], options: [{ count: 8, maxChallenge: 0.25 }], higherSlots: [] },
};

function anEntry(name: string, edition: Edition, actions: readonly EntryAction[] = []) {
  return { name, edition, mechanics: { ...NO_ENTRY_MECHANICS, actions } };
}

describe('withBoundCreatures', () => {
  it('Given derselbe Name in beiden Regelversionen, Then gilt die Bindung nur in der eigenen', () => {
    const entries = [anEntry('Tiere beschwören', '2014'), anEntry('Tiere beschwören', '2024')];

    const bound = withBoundCreatures(entries, [STRIDER], 'spell');

    expect(bound.map(({ mechanics }) => mechanics.actions.length)).toEqual([1, 0]);
  });

  it('Given ein Zauber ohne Beschwörung, Then darf man das Rufen auch weglassen', () => {
    const [entry] = withBoundCreatures([anEntry('Tiere beschwören', '2014')], [STRIDER], 'spell');

    expect(summonActionOf(entry?.mechanics ?? NO_ENTRY_MECHANICS)?.optional).toBe(true);
  });

  it('Given eine gebundene Kreatur über dem Herausforderungsgrad des Zaubers, Then kommt sie einmal', () => {
    const [entry] = withBoundCreatures([anEntry('Tiere beschwören', '2014', [CONJURE])], [STRIDER], 'spell');
    const summon = summonActionOf(entry?.mechanics ?? NO_ENTRY_MECHANICS) ?? CONJURE;

    const maximum = summonMaximum(summon, {
      cast: { spellLevel: 3, slotLevel: 3 },
      creature: { id: 'homebrew:1', challengeRating: 5 },
    });

    expect(maximum).toBe(1);
  });

  it('Given ein Merkmal desselben Namens, Then trifft die Bindung an den Zauber es nicht', () => {
    const entries = [anEntry('Tiere beschwören', '2014')];

    expect(withBoundCreatures(entries, [STRIDER], 'feature')).toBe(entries);
  });
});
