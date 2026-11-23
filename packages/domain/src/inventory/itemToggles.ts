import { toggleEffectId } from '../character/featureMechanics';
import { toggleDuration } from '../compendium/entryMechanics';
import type { Item } from '../compendium/item';
import type { Effect } from '../effects/effect';
import type { EffectChange } from '../effects/effectChange';
import { type EffectHolder, toggleEffect } from '../effects/effectHolder';
import { isInEffect, isOwnWeaponChange, ownWeaponChanges } from './equipment';
import { type EntryResolver, type Inventory, type InventoryEntry, InvalidItemToggleError } from './inventory';
import { ItemPowerError } from './itemPowers';

/** So beginnt die Kennung jedes Schalters eines Gegenstands, gleich welches Exemplar */
const ITEM_TOGGLE_PREFIX = 'toggle:item:';

/** Fest je Exemplar und Schalter: Zwei Flammenzungen brennen getrennt. */
export function itemToggleEffectId(entry: Pick<InventoryEntry, 'id'>, toggleIndex: number): string {
  return toggleEffectId(`item:${entry.id}`, toggleIndex);
}

export interface ItemToggle {
  readonly entry: InventoryEntry;
  readonly item: Item;
  readonly toggleIndex: number;
  /** Der Träger: An seinem Zug läuft ein Schalter mit Dauer herunter. */
  readonly anchorId: string;
}

/** Einschalten geht nur, solange der Gegenstand wirkt (angelegt und eingestimmt); ausschalten immer. */
export function switchItemToggle<T extends EffectHolder>(
  holder: T,
  { entry, item, toggleIndex, anchorId }: ItemToggle,
): T {
  const effect = itemToggleEffect(entry, item, toggleIndex);
  const toggle = item.mechanics.toggles[toggleIndex];
  if (!holder.effects.some(({ id }) => id === effect.id) && !isInEffect(entry, item)) {
    throw new ItemPowerError('notInEffect');
  }
  return toggleEffect(
    holder,
    toggle === undefined ? effect : { ...effect, duration: toggleDuration(toggle, anchorId) },
  );
}

/** Abgelegt, eingepackt oder entfernt: Die Schalter des Gegenstands gehen aus. Sonst bleibt es dasselbe Objekt. */
export function withoutInactiveItemToggles<T extends EffectHolder>(
  holder: T,
  inventory: Inventory,
  resolve: EntryResolver,
): T {
  const active = new Set(inventory.entries.flatMap((entry) => activeToggleIds(entry, resolve(entry))));
  const kept = holder.effects.filter(({ id }) => !id.startsWith(ITEM_TOGGLE_PREFIX) || active.has(id));
  return kept.length === holder.effects.length ? holder : { ...holder, effects: kept };
}

function activeToggleIds(entry: InventoryEntry, item: Item | null): string[] {
  return item === null || !isInEffect(entry, item)
    ? []
    : item.mechanics.toggles.map((_, index) => itemToggleEffectId(entry, index));
}

/** Ein Schalter des Gegenstands als Wirkung am Träger; sie liegt an, solange er eingeschaltet ist. */
export function itemToggleEffect(entry: InventoryEntry, item: Item, toggleIndex: number): Effect {
  const toggle = item.mechanics.toggles[toggleIndex];
  if (toggle === undefined) {
    throw new InvalidItemToggleError(toggleIndex);
  }
  return {
    id: itemToggleEffectId(entry, toggleIndex),
    name: item.name,
    source: 'item',
    changes: toggle.changes,
    duration: { kind: 'untilRemoved' },
  };
}

/**
 * Was nur für Angriffe mit dieser Waffe gilt: passiv, sobald sie eingestimmt ist, wenn sie es verlangt, und aus ihren
 * eingeschalteten Schaltern.
 */
export function ownChangesOf(
  entry: InventoryEntry,
  item: Item,
  effects: readonly Pick<Effect, 'id' | 'changes'>[],
): EffectChange[] {
  const passive = !item.attunement || entry.attuned ? ownWeaponChanges(item.mechanics.passive) : [];
  const toggleIds = new Set(item.mechanics.toggles.map((_, index) => itemToggleEffectId(entry, index)));
  const toggled = effects
    .filter((effect) => toggleIds.has(effect.id))
    .flatMap((effect) => effect.changes.filter(isOwnWeaponChange));
  return [...passive, ...toggled];
}
