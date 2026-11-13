import type { InventoryView } from '@dnd/application';
import { chargesLeft } from '@dnd/domain';
import { damageWithExtrasText } from '../../compendium/presenters/itemLabels';
import { signed } from '../wizard/wizardLabels';
import { displayName } from './inventoryPresenter';
import {
  itemPowersOf,
  type ItemPowerModel,
  itemTogglesOf,
  type ItemToggleModel,
  type ItemUseContext,
} from './itemPowersPresenter';

type Translate = (key: string, values?: Record<string, string | number>) => string;

export interface FavoriteRow {
  readonly entryId: string;
  readonly name: string;
  /** „+6 · 1W8+3 Hieb“, „7 / 10“, „× 3“ */
  readonly detail: string;
  /** Schnellzugriff: Trinken, Wirken, Benutzen; bei mehreren ein Menü */
  readonly powers: readonly ItemPowerModel[];
  readonly toggles: readonly ItemToggleModel[];
}

/** Was mit dem Stern markiert ist, für die Kachel „Favoriten“ der Übersicht */
export function favoriteRows(inventory: InventoryView, use: ItemUseContext): FavoriteRow[] {
  return inventory.entries
    .filter(({ entry }) => entry.favorite)
    .map((view) => {
      const name = displayName(view);
      const { entry, item } = view;
      return {
        entryId: entry.id,
        name,
        detail: detailOf(view, use.t),
        powers: item === null ? [] : itemPowersOf({ entry, item, name }, use),
        toggles: item === null ? [] : itemTogglesOf({ entry, item }, use),
      };
    });
}

function detailOf({ entry, item, attack }: InventoryView['entries'][number], t: Translate): string {
  if (attack !== null) {
    const damage =
      attack.damage === null && attack.extraDamage.length === 0
        ? []
        : [damageWithExtrasText(attack.damage, attack.extraDamage, t)];
    return [signed(attack.attackBonus), ...damage].join(' · ');
  }
  if (item?.charges != null) {
    return t('characters.inventory.charges', { remaining: chargesLeft(entry, item), maximum: item.charges.maximum });
  }
  return entry.quantity === 1 ? (item === null ? '' : t(`items.categories.${item.category}`)) : `× ${entry.quantity}`;
}
