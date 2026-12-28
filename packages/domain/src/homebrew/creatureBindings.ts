import type { Edition } from '../campaign/edition';
import type { EntryMechanics, SummonAction } from '../compendium/entryMechanics';
import type { CreatureBinding, CreatureBindingKind } from './homebrewCreature';

/** Die Bindung samt der Kreatur, die sie vorschlägt */
export interface BoundCreature extends CreatureBinding {
  readonly creatureId: string;
  readonly edition: Edition;
}

interface Bindable {
  readonly name: string;
  readonly edition: Edition;
  readonly mechanics: EntryMechanics;
}

/**
 * Zauber bzw. Fähigkeiten samt den Kreaturen, die an sie gebunden sind. Ruft der Eintrag schon Wesen, kommen sie zur
 * Auswahl dazu; sonst bekommt er eine Beschwörung, die man beim Wirken auch weglassen kann.
 */
export function withBoundCreatures<T extends Bindable>(
  entries: readonly T[],
  bound: readonly BoundCreature[],
  kind: CreatureBindingKind,
): readonly T[] {
  const idsByEntry = idsByEntryOf(bound.filter((binding) => binding.kind === kind));
  if (idsByEntry.size === 0) {
    return entries;
  }
  return entries.map((entry) => {
    const ids = idsByEntry.get(keyOf(entry));
    return ids === undefined ? entry : { ...entry, mechanics: mechanicsCalling(entry.mechanics, ids) };
  });
}

function idsByEntryOf(bound: readonly BoundCreature[]): ReadonlyMap<string, readonly string[]> {
  const ids = new Map<string, string[]>();
  for (const binding of bound) {
    const key = keyOf(binding);
    ids.set(key, [...(ids.get(key) ?? []), binding.creatureId]);
  }
  return ids;
}

function mechanicsCalling(mechanics: EntryMechanics, bound: readonly string[]): EntryMechanics {
  const index = mechanics.actions.findIndex((action) => action.kind === 'summon');
  if (index === -1) {
    const summon: SummonAction = { kind: 'summon', creatures: [], count: 1, exclusive: false, optional: true, bound };
    return { ...mechanics, actions: [...mechanics.actions, summon] };
  }
  return {
    ...mechanics,
    actions: mechanics.actions.map((action, position) =>
      position === index && action.kind === 'summon' ? { ...action, bound } : action,
    ),
  };
}

function keyOf({ edition, name }: { readonly edition: Edition; readonly name: string }): string {
  return `${edition}:${name.toLowerCase()}`;
}
