import type { ItemSummary } from '@dnd/application';
import { needsBaseItem } from '@dnd/domain';
import { costText, weightText } from '../../compendium/presenters/itemLabels';
import { itemTypeText } from '../../compendium/components/itemTypeText';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Ein Gegenstand der Schatzkammer, wie ihn der Dialog „Gegenstand hinzufügen“ braucht */
export interface ItemOption {
  readonly id: string;
  readonly name: string;
  /** „Waffe (beliebiges Schwert) · selten · erfordert Einstimmung“ */
  readonly detail: string;
  /** „15 GM · 1,5 kg“ */
  readonly meta: string;
  readonly magic: boolean;
  /** Ausrüstungspaket: Es kommt als Inhalt ins Inventar. */
  readonly pack: boolean;
  /** Magische Waffe oder Rüstung ohne eigene Werte */
  readonly baseKind: 'weapon' | 'armor' | null;
  /** Vorgeschlagene Anzahl, etwa 20 bei Bolzen */
  readonly bundle: number;
}

export interface BaseOption {
  readonly id: string;
  readonly name: string;
  readonly kind: 'weapon' | 'armor';
}

export function itemOptionsOf(
  items: readonly ItemSummary[],
  t: Translate,
): { readonly options: readonly ItemOption[]; readonly bases: readonly BaseOption[] } {
  return {
    options: items.map((item) => ({
      id: item.id,
      name: item.name,
      detail: itemTypeText(item, t),
      meta: metaOf(item),
      magic: item.rarity !== null,
      pack: item.contents.length > 0,
      baseKind: needsBaseItem(item) ? (item.category === 'weapon' ? 'weapon' : 'armor') : null,
      bundle: item.bundle,
    })),
    bases: items.flatMap((item): BaseOption[] => {
      if (item.rarity !== null) {
        return [];
      }
      if (item.weapon !== null) {
        return [{ id: item.id, name: item.name, kind: 'weapon' }];
      }
      return item.armor === null ? [] : [{ id: item.id, name: item.name, kind: 'armor' }];
    }),
  };
}

function metaOf(item: ItemSummary): string {
  const cost = item.cost === null ? [] : [costText(item.cost)];
  const weight = item.weight === null || item.weight === 0 ? [] : [weightText(item.weight * item.bundle)];
  return [...cost, ...weight].join(' · ');
}
