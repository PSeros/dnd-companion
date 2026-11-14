import type { CampaignItemView, HeroView, ItemSummary } from '@dnd/application';
import { type ItemCost, type ItemVisibility, needsBaseItem } from '@dnd/domain';
import { type CopyOptions, copyOptionsOf } from '../../characters/inventory/itemOptions';
import { compendiumHref } from '../../compendium/compendiumLinks';
import { armorSummary, costText, weaponSummary } from '../../compendium/presenters/itemLabels';
import { portraitUrl } from '../../characters/sheet/portraitUrl';
import { campaignItemHref } from './campaignItemParams';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Eine Zeile der Gegenstandsliste – aus dem Abenteuer oder aus der Schatzkammer */
export interface CampaignItemRow {
  /** Unter dieser Kennung kommt der Gegenstand ins Inventar */
  readonly id: string;
  readonly name: string;
  /** „Waffe · 1W6 Stich + 1W4 Gift“ */
  readonly detail: string;
  readonly rarity: string;
  readonly magic: boolean;
  readonly price: string | null;
  readonly cost: ItemCost | null;
  /** null bei Gegenständen der Schatzkammer */
  readonly visibility: ItemVisibility | null;
  readonly href: string;
  /** Magische Waffe oder Rüstung ohne eigene Werte braucht eine Grundlage. */
  readonly baseKind: 'weapon' | 'armor' | null;
  /** Sorte, Zauber der Schriftrolle und Startbestand wählt die SL beim Geben. */
  readonly copy: CopyOptions;
}

export interface HeroOption {
  readonly id: string;
  readonly name: string;
  /** „Magier 3“ */
  readonly detail: string;
  readonly portrait: string | null;
}

type Listed = Pick<ItemSummary, 'name' | 'category' | 'rarity' | 'weapon' | 'armor' | 'bonus' | 'cost'>;

export function campaignItemRows(
  views: readonly CampaignItemView[],
  campaignId: string,
  t: Translate,
): CampaignItemRow[] {
  return views.map((view) => ({
    ...rowOf(view.item, t),
    id: view.item.id,
    visibility: view.visibility,
    href: campaignItemHref(campaignId, view.id),
    baseKind: null,
    copy: copyOptionsOf(view.item),
  }));
}

/** Ausrüstungspakete gibt die SL nicht – sie sind nur ihr Inhalt. */
export function treasuryRows(items: readonly ItemSummary[], t: Translate): CampaignItemRow[] {
  return items
    .filter((item) => item.contents.length === 0)
    .map((item) => ({
      ...rowOf(item, t),
      id: item.id,
      visibility: null,
      href: compendiumHref({ kind: 'item', slug: item.slug, edition: item.edition }),
      baseKind: needsBaseItem(item) ? (item.category === 'weapon' ? 'weapon' : 'armor') : null,
      copy: copyOptionsOf(item),
    }));
}

export function heroOptions(heroes: readonly HeroView[]): HeroOption[] {
  return heroes.map(({ summary }) => ({
    id: summary.id,
    name: summary.name,
    detail: summary.classes.map((entry) => `${entry.name} ${entry.level}`).join(' / '),
    portrait: portraitUrl(summary),
  }));
}

function rowOf(item: Listed, t: Translate) {
  const stats = [
    ...(item.weapon === null ? [] : [weaponSummary(item.weapon, t)]),
    ...(item.armor === null ? [] : [armorSummary(item.armor, item.bonus, t)]),
  ];
  return {
    name: item.name,
    detail: [t(`items.categories.${item.category}`), ...stats].join(' · '),
    rarity: item.rarity === null ? t('campaigns.items.nonmagic') : t(`items.rarities.${item.rarity}`),
    magic: item.rarity !== null,
    price: item.cost === null ? null : costText(item.cost),
    cost: item.cost,
  };
}
