import type { ItemSummary } from '@dnd/application';
import type { Edition, ItemCategory } from '@dnd/domain';
import { itemTypeText } from '../compendium/components/itemTypeText';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Ein Gegenstand der Schatzkammer, dessen Werte der Editor übernehmen kann */
export interface ItemTemplate {
  readonly id: string;
  readonly slug: string;
  readonly edition: Edition;
  readonly name: string;
  readonly category: ItemCategory;
  /** „Waffe · selten“ */
  readonly detail: string;
}

/** Ausrüstungspakete taugen nicht als Vorlage – sie sind nur ihr Inhalt. */
export function itemTemplatesOf(items: readonly ItemSummary[], t: Translate): ItemTemplate[] {
  return items
    .filter((item) => item.contents.length === 0)
    .map((item) => ({
      id: item.id,
      slug: item.slug,
      edition: item.edition,
      name: item.name,
      category: item.category,
      detail: itemTypeText(item, t),
    }));
}
