import type { InventoryEntryView, InventoryView } from '@dnd/application';
import {
  campaignItemIdOf,
  isEquippable,
  isPackSource,
  type Item,
  MAX_ATTUNED_ITEMS,
  type WeaponAttack,
} from '@dnd/domain';
import { compendiumHref } from '../../compendium/compendiumLinks';
import {
  armorSummary,
  damageText,
  damageWithExtrasText,
  weaponSummary,
  weightText,
} from '../../compendium/presenters/itemLabels';
import { effectText } from '../../items/editor/effectLabels';
import { signed } from '../wizard/wizardLabels';
import { displayName, type InventoryModel, isStackable, placesFor } from './inventoryPresenter';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface CardStat {
  readonly label: string;
  readonly value: string;
}

export interface ItemCardModel {
  readonly entryId: string;
  readonly name: string;
  /** „Waffe · beliebiges Schwert“ */
  readonly kind: string;
  readonly badges: readonly { readonly label: string; readonly magic: boolean }[];
  readonly stats: readonly CardStat[];
  /** „Resistenz gegen Gift“ – was der Gegenstand am Bogen ändert */
  readonly effects: readonly string[];
  /** Markdown */
  readonly description: string;
  readonly charges: { readonly remaining: number; readonly maximum: number } | null;
  /** null, wenn der Gegenstand keine Einstimmung verlangt */
  readonly attunement: { readonly attuned: boolean; readonly blocked: boolean } | null;
  /** null, wenn sich der Gegenstand nicht anlegen lässt; Anlegen holt ihn aus dem Behälter an den Körper */
  readonly equipped: boolean | null;
  readonly stackable: boolean;
  readonly quantity: number;
  readonly favorite: boolean;
  readonly places: readonly {
    readonly containerId: string | null;
    readonly label: string;
    readonly current: boolean;
  }[];
  readonly compendiumHref: string | null;
  /** Nur eigene Gegenstände lassen sich bearbeiten. */
  readonly editHref: string | null;
  readonly source: string;
  /** Selbst gemacht: „Eigener Gegenstand“, „Von der Spielleitung“ oder „Homebrew“ – als Zeichen auf der Karte */
  readonly homebrew: string | null;
  /** Von der Spielleitung bekommen und noch nicht angesehen */
  readonly received: boolean;
}

/** Die große Gegenstandskarte rechts neben den Kacheln */
export function itemCardModel(
  view: InventoryEntryView,
  context: {
    readonly model: InventoryModel;
    readonly inventory: InventoryView;
    readonly characterId: string;
    readonly t: Translate;
  },
): ItemCardModel {
  return { ...describedItem(view, context), ...entryControls(view, context) };
}

/** Was der Gegenstand ist – aus dem Kompendium bzw. dem eigenen Eintrag */
function describedItem(
  view: InventoryEntryView,
  context: { readonly inventory: InventoryView; readonly t: Translate },
): Omit<ItemCardModel, keyof ReturnType<typeof entryControls>> {
  const { entry, item } = view;
  const { t } = context;
  if (item === null) {
    return missingItem(view, t);
  }
  return {
    entryId: entry.id,
    name: displayName(view),
    kind: kindText(item, t),
    badges: badgesOf(item, { tracksWeight: context.inventory.encumbrance !== null, t }),
    stats: statsOf(item, view.attack, t),
    effects: item.changes.map((change) => effectText(change, t)).filter((text) => text !== ''),
    description: item.description,
    charges: item.charges === null ? null : { remaining: item.charges - entry.chargesUsed, maximum: item.charges },
    compendiumHref: inCompendium(view)
      ? compendiumHref({ kind: 'item', slug: item.slug, edition: item.edition })
      : null,
    source: sourceText(item, t),
    homebrew: homebrewLabel({ entry, item }, t),
  };
}

/** Ein Eintrag, dessen Gegenstand es im Kompendium nicht mehr gibt (etwa ein entferntes Paket) */
function missingItem(view: InventoryEntryView, t: Translate): ReturnType<typeof describedItem> {
  return {
    entryId: view.entry.id,
    name: displayName(view),
    kind: t('characters.inventory.missing'),
    badges: [],
    stats: [],
    effects: [],
    description: '',
    charges: null,
    compendiumHref: null,
    source: '',
    homebrew: null,
  };
}

/** Was der Spieler an diesem Eintrag ändern kann */
function entryControls(
  view: InventoryEntryView,
  context: { readonly model: InventoryModel; readonly inventory: InventoryView; readonly characterId: string },
) {
  const { entry, item } = view;
  return {
    attunement:
      item?.attunement === true
        ? { attuned: entry.attuned, blocked: !entry.attuned && context.inventory.attuned >= MAX_ATTUNED_ITEMS }
        : null,
    equipped: item !== null && isEquippable(item) ? entry.equipped : null,
    stackable: isStackable(view),
    quantity: entry.quantity,
    favorite: entry.favorite,
    received: entry.received,
    editHref: entry.item.source === 'custom' ? `/characters/${context.characterId}/items/${entry.id}/edit` : null,
    places: placesFor(entry, context.model, context.inventory).map((place) => ({
      ...place,
      current: place.containerId === entry.containerId,
    })),
  };
}

/** Eigene Gegenstände und die der Spielleitung stehen in keiner Schatzkammer. */
function inCompendium(view: InventoryEntryView): boolean {
  return view.entry.item.source === 'compendium' && campaignItemIdOf(view.entry.item.reference.id) === null;
}

function kindText(item: Item, t: Translate): string {
  const category = t(`items.categories.${item.category}`);
  return item.variant === null ? category : `${category} · ${item.variant}`;
}

function badgesOf(item: Item, context: { readonly tracksWeight: boolean; readonly t: Translate }) {
  const { t } = context;
  const rarity =
    item.rarity === null
      ? []
      : [{ label: t('items.magicRarity', { rarity: t(`items.rarities.${item.rarity}`) }), magic: true }];
  const attunement = item.attunement
    ? [{ label: [t('items.requiresAttunement'), item.attunementRequirement].filter(Boolean).join(' '), magic: false }]
    : [];
  const weight =
    context.tracksWeight && item.weight !== null && item.weight > 0
      ? [{ label: weightText(item.weight), magic: false }]
      : [];
  return [...rarity, ...attunement, ...weight];
}

function statsOf(item: Item, attack: WeaponAttack | null, t: Translate): CardStat[] {
  return [...weaponStats(item, attack, t), ...armorStats(item, t), ...containerStats(item, t)];
}

function weaponStats(item: Item, attack: WeaponAttack | null, t: Translate): CardStat[] {
  const weapon = item.weapon;
  if (weapon === null) {
    return [];
  }
  const range =
    weapon.range === null ? [] : [{ label: t('items.range'), value: `${weapon.range.normal}/${weapon.range.long} m` }];
  const mastery = weapon.mastery === null ? [] : [{ label: t('items.mastery'), value: weapon.mastery }];
  if (attack === null) {
    return [{ label: t('items.damage'), value: weaponSummary(weapon, t) }, ...range, ...mastery];
  }
  const damage =
    attack.damage === null && attack.extraDamage.length === 0
      ? []
      : [{ label: t('items.damage'), value: damageWithExtrasText(attack.damage, attack.extraDamage, t) }];
  const versatile =
    attack.versatileDamage === null
      ? []
      : [{ label: t('items.versatile'), value: damageText(attack.versatileDamage, t) }];
  return [
    { label: t('items.attack'), value: signed(attack.attackBonus) },
    ...damage,
    ...versatile,
    ...range,
    ...mastery,
  ];
}

function armorStats(item: Item, t: Translate): CardStat[] {
  const armor = item.armor;
  if (armor === null) {
    return [];
  }
  const stealth = armor.stealthDisadvantage ? [{ label: t('items.stealth'), value: t('items.disadvantage') }] : [];
  return [{ label: t('items.armorClass'), value: armorSummary(armor, item.bonus, t) }, ...stealth];
}

function containerStats(item: Item, t: Translate): CardStat[] {
  const container = item.container;
  if (container === null) {
    return [];
  }
  const value = container.weightless
    ? t('characters.inventory.weightless')
    : container.capacity === null
      ? t('items.capacityUnknown')
      : weightText(container.capacity);
  return [{ label: t('items.capacity'), value }];
}

/** SRD oder Inhaltspaket als Text; Selbstgemachtes zeigt stattdessen das Homebrew-Zeichen (`homebrew`). */
function sourceText(item: Item, t: Translate): string {
  if (item.source === 'homebrew') {
    return '';
  }
  return isPackSource(item.source) ? t('items.sources.pack') : t(`items.sources.${item.source}`);
}

/** Wer den Gegenstand gemacht hat – der Spieler selbst, die Spielleitung oder ein Homebrew-Eintrag */
function homebrewLabel(
  { entry, item }: { readonly entry: InventoryEntryView['entry']; readonly item: Item },
  t: Translate,
): string | null {
  if (entry.item.source === 'custom') {
    return t('characters.inventory.custom');
  }
  if (campaignItemIdOf(item.id) !== null) {
    return t('characters.inventory.fromGameMaster');
  }
  return item.source === 'homebrew' ? t('items.sources.homebrew') : null;
}
