import type { InventoryEntryView, InventoryView } from '@dnd/application';
import {
  campaignItemIdOf,
  chargesLeft,
  COINS,
  entryName,
  type InventoryEntry,
  isEquippable,
  type Item,
  type ItemCategory,
  MAX_ATTUNED_ITEMS,
  needsBaseItem,
} from '@dnd/domain';
import { COIN_LABELS, weightText } from '../../compendium/presenters/itemLabels';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export type ItemIcon =
  'weapon' | 'armor' | 'shield' | 'potion' | 'ring' | 'wand' | 'scroll' | 'tool' | 'container' | 'gear' | 'magic';

export interface Tile {
  readonly entryId: string;
  readonly name: string;
  /** „Ladungen 5/7 · 0,75 kg“ */
  readonly meta: string;
  readonly icon: ItemIcon;
  readonly magic: boolean;
  readonly attuned: boolean;
  /** null, wenn der Gegenstand nicht am Körper liegt oder sich nicht anlegen lässt */
  readonly equipped: boolean | null;
  readonly favorite: boolean;
  /** Von der Spielleitung bekommen und noch nicht angesehen */
  readonly received: boolean;
  /** Selbst gemacht: „Eigener Gegenstand“, „Von der Spielleitung“ oder „Homebrew“ – als Zeichen auf der Kachel */
  readonly homebrew: string | null;
  /** Mit Knöpfen für die Anzahl (Fackeln, Bolzen …) */
  readonly stackable: boolean;
  readonly quantity: number;
  readonly selected: boolean;
  /** Behälter nehmen gezogene Kacheln auf. */
  readonly container: boolean;
  /** Wohin sich die Kachel ziehen lässt (null = am Körper) – nicht an ihren Ort und nicht in sich selbst */
  readonly targets: readonly (string | null)[];
}

/** Kennung der Gruppe „Am Körper“; jede andere Gruppe heißt wie ihr Behälter */
export const BODY_GROUP = 'body';

export interface TileGroup {
  /** `body` oder die Kennung des Behälters */
  readonly id: string;
  readonly name: string;
  readonly meta: string;
  readonly tiles: readonly Tile[];
}

export interface Place {
  /** null = am Körper */
  readonly containerId: string | null;
  readonly label: string;
}

export interface LoadModel {
  readonly weight: string;
  readonly capacity: string;
  /** 0–100 für den Balken */
  readonly percent: number;
  /** Markierungen der Variante bei belastet und stark belastet, in Prozent */
  readonly marks: readonly number[];
  /** null = alles in Ordnung */
  readonly warning: string | null;
}

export interface InventoryToolbar {
  readonly coins: readonly { readonly code: string; readonly value: number }[];
  readonly load: LoadModel | null;
  readonly attuned: number;
  readonly attunementLimit: number;
}

export interface InventoryModel {
  readonly toolbar: InventoryToolbar;
  readonly groups: readonly TileGroup[];
  /** Ziele beim Hinzufügen und Verschieben: am Körper und jeder Behälter */
  readonly places: readonly Place[];
  readonly selected: InventoryEntryView | null;
}

/** Gruppen und Kacheln des Inventars: zuerst „Am Körper“, dann jeder Behälter mit seinem Inhalt */
export function inventoryModel(
  inventory: InventoryView,
  context: { readonly selectedId: string | null; readonly t: Translate },
): InventoryModel {
  const selected =
    inventory.entries.find(({ entry }) => entry.id === context.selectedId) ?? inventory.entries[0] ?? null;
  const containers = inventory.entries.filter(({ item }) => item?.container != null);
  return {
    toolbar: toolbar(inventory, context.t),
    groups: groupsOf(inventory, { containers, selectedId: selected?.entry.id ?? null, t: context.t }),
    places: [
      { containerId: null, label: context.t('characters.inventory.body') },
      ...containers.map(({ entry }) => ({ containerId: entry.id, label: entryName(entry) })),
    ],
    selected,
  };
}

/** Leere Behälter bekommen keine eigene Gruppe – sie stehen als Kachel dort, wo sie liegen. */
function groupsOf(
  inventory: InventoryView,
  context: {
    readonly containers: readonly InventoryEntryView[];
    readonly selectedId: string | null;
    readonly t: Translate;
  },
): TileGroup[] {
  const { t } = context;
  const tracksWeight = inventory.encumbrance !== null;
  const tileContext = { selectedId: context.selectedId, tracksWeight, targetsOf: targetsIn(inventory), t };
  const tilesIn = (containerId: string | null) =>
    inventory.entries.filter(({ entry }) => entry.containerId === containerId).map((view) => tile(view, tileContext));
  const body = {
    id: BODY_GROUP,
    name: t('characters.inventory.body'),
    meta: groupWeight(inventory, null, tracksWeight),
    tiles: tilesIn(null),
  };
  const containerGroups = context.containers.map((container) => ({
    id: container.entry.id,
    name: entryName(container.entry),
    meta: containerMeta(inventory, container, { tracksWeight, t }),
    tiles: tilesIn(container.entry.id),
  }));
  return [body, ...containerGroups.filter((group) => group.tiles.length > 0)];
}

/** Ziele zum Ziehen: am Körper und jeder Behälter – außer dem eigenen Ort, dem Eintrag selbst und seinem Inhalt */
function targetsIn(inventory: InventoryView): (entry: InventoryEntry) => (string | null)[] {
  const places = [
    null,
    ...inventory.entries.filter(({ item }) => item?.container != null).map(({ entry }) => entry.id as string),
  ];
  return (entry) => {
    const inside = descendantsOf(entry.id, inventory);
    return places.filter((place) => place !== entry.containerId && (place === null || !inside.has(place)));
  };
}

/** Wohin ein Eintrag verschoben werden kann – nicht in sich selbst oder in seinen eigenen Inhalt */
export function placesFor(entry: InventoryEntry, model: InventoryModel, inventory: InventoryView): Place[] {
  const inside = descendantsOf(entry.id, inventory);
  return model.places.filter((place) => place.containerId === null || !inside.has(place.containerId));
}

/** Mehr als eines gibt es schon, sonst nur bei gewöhnlicher Ausrüstung – nicht bei Rüstung, Behältern und Unikaten */
export function isStackable({ entry, item }: InventoryEntryView): boolean {
  if (entry.quantity !== 1) {
    return true;
  }
  return (
    item !== null &&
    item.armor === null &&
    !item.attunement &&
    item.container === null &&
    !needsBaseItem(item) &&
    !isUnique(item)
  );
}

function isUnique(item: Item): boolean {
  return item.rarity !== null && item.category !== 'potion' && item.category !== 'scroll';
}

function tile(
  view: InventoryEntryView,
  context: {
    readonly selectedId: string | null;
    readonly tracksWeight: boolean;
    readonly targetsOf: (entry: InventoryEntry) => (string | null)[];
    readonly t: Translate;
  },
): Tile {
  const { entry, item } = view;
  return {
    entryId: entry.id,
    name: displayName(view),
    meta: tileMeta(view, context).join(' · '),
    icon: item === null ? 'gear' : iconOf(item),
    magic: item?.rarity != null,
    attuned: entry.attuned,
    equipped: entry.containerId === null && item !== null && isEquippable(item) ? entry.equipped : null,
    favorite: entry.favorite,
    received: entry.received,
    homebrew: homebrewLabel(view, context.t),
    stackable: isStackable(view),
    quantity: entry.quantity,
    selected: entry.id === context.selectedId,
    container: item?.container != null,
    targets: context.targetsOf(entry),
  };
}

/** Magische Waffen und Rüstungen mit Grundgegenstand: „Rüstung, +1 (Kettenhemd)“ */
/** Wer den Gegenstand gemacht hat – der Spieler selbst, die Spielleitung oder ein Homebrew-Eintrag */
export function homebrewLabel({ entry, item }: InventoryEntryView, t: Translate): string | null {
  if (entry.item.source === 'custom') {
    return t('characters.inventory.custom');
  }
  if (entry.item.source === 'compendium' && campaignItemIdOf(entry.item.reference.id) !== null) {
    return t('characters.inventory.fromGameMaster');
  }
  return item?.source === 'homebrew' ? t('items.sources.homebrew') : null;
}

export function displayName({ entry }: InventoryEntryView): string {
  const copy = entry.variant ?? entry.scroll?.spell.name ?? null;
  const name = copy === null ? entryName(entry) : `${entryName(entry)} (${copy})`;
  return entry.baseItem === null ? name : `${name} (${entry.baseItem.name})`;
}

function tileMeta(
  { entry, item }: InventoryEntryView,
  context: { readonly tracksWeight: boolean; readonly t: Translate },
): string[] {
  const { t } = context;
  const charges =
    item?.charges == null
      ? []
      : [t('characters.inventory.charges', { remaining: chargesLeft(entry, item), maximum: item.charges.maximum })];
  const custom = entry.item.source === 'custom' ? [t('characters.inventory.custom')] : [];
  const missing = item === null ? [t('characters.inventory.missing')] : [];
  const weight =
    context.tracksWeight && item?.weight != null && item.weight > 0 ? [weightText(item.weight * entry.quantity)] : [];
  return [...missing, ...charges, ...custom, ...weight];
}

const CATEGORY_ICONS: Readonly<Record<ItemCategory, ItemIcon>> = {
  weapon: 'weapon',
  armor: 'armor',
  gear: 'gear',
  tool: 'tool',
  potion: 'potion',
  ring: 'ring',
  rod: 'wand',
  scroll: 'scroll',
  staff: 'wand',
  wand: 'wand',
  wondrous: 'magic',
};

function iconOf(item: Item): ItemIcon {
  if (item.container !== null) {
    return 'container';
  }
  return item.armor?.type === 'shield' ? 'shield' : CATEGORY_ICONS[item.category];
}

function toolbar(inventory: InventoryView, t: Translate): InventoryToolbar {
  return {
    coins: COINS.filter((coin) => coin === 'gp' || inventory.coins[coin] > 0)
      .reverse()
      .map((coin) => ({ code: COIN_LABELS[coin], value: inventory.coins[coin] })),
    load: loadModel(inventory, t),
    attuned: inventory.attuned,
    attunementLimit: MAX_ATTUNED_ITEMS,
  };
}

function loadModel(inventory: InventoryView, t: Translate): LoadModel | null {
  const encumbrance = inventory.encumbrance;
  if (encumbrance === null) {
    return null;
  }
  const percentOf = (weight: number) => Math.min(100, Math.round((weight / encumbrance.capacity) * 1000) / 10);
  const { thresholds } = encumbrance;
  return {
    weight: weightText(Math.round(encumbrance.weight * 10) / 10),
    capacity: weightText(encumbrance.capacity),
    percent: percentOf(encumbrance.weight),
    marks: thresholds === null ? [] : [percentOf(thresholds.encumbered), percentOf(thresholds.heavilyEncumbered)],
    warning: encumbrance.level === 'none' ? null : t(`characters.inventory.load.${encumbrance.level}`),
  };
}

function groupWeight(inventory: InventoryView, containerId: string | null, tracksWeight: boolean): string {
  if (!tracksWeight) {
    return '';
  }
  const weight = inventory.entries
    .filter(({ entry, item }) => entry.containerId === containerId && item?.container == null)
    .reduce((sum, { entry, item }) => sum + (item?.weight ?? 0) * entry.quantity, 0);
  return weightText(Math.round(weight * 10) / 10);
}

function containerMeta(
  inventory: InventoryView,
  container: InventoryEntryView,
  context: { readonly tracksWeight: boolean; readonly t: Translate },
): string {
  if (container.item?.container?.weightless === true) {
    return context.tracksWeight ? context.t('characters.inventory.weightless') : '';
  }
  return groupWeight(inventory, container.entry.id, context.tracksWeight);
}

function descendantsOf(entryId: string, inventory: InventoryView): Set<string> {
  const found = new Set<string>([entryId]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const { entry } of inventory.entries) {
      if (entry.containerId !== null && found.has(entry.containerId) && !found.has(entry.id)) {
        found.add(entry.id);
        grew = true;
      }
    }
  }
  return found;
}
