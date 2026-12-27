import type { ItemSummary } from '@dnd/application';
import { needsBaseItem } from '@dnd/domain';
import { costText, weightText } from '../../compendium/presenters/itemLabels';
import { itemTypeText } from '../../compendium/components/itemTypeText';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Was je Exemplar beim Hinzufügen oder Geben gewählt wird */
export interface CopyOptions {
  /** Sorten, aus denen beim Hinzufügen eine gewählt wird (Trank des Widerstands); leer ohne Wahl */
  readonly variants: readonly string[];
  /** Zauberschriftrolle: Zauber und Grad werden beim Hinzufügen gewählt. */
  readonly spellScroll: boolean;
  /** Gewürfelter Startbestand wie „1W6+4“: Der Wurf wird eingetippt; null ohne Wurf */
  readonly rolledCharges: string | null;
}

/** Ein Gegenstand der Schatzkammer, wie ihn der Dialog „Gegenstand hinzufügen“ braucht */
export interface ItemOption extends CopyOptions {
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

/** Ein Zauber für eine Zauberschriftrolle */
export interface ScrollSpellOption {
  readonly id: string;
  readonly name: string;
  readonly level: number;
}

export interface BaseOption {
  readonly id: string;
  readonly name: string;
  readonly kind: 'weapon' | 'armor';
}

/** Alles, woraus der Dialog „Gegenstand hinzufügen“ wählen lässt */
export interface Treasury {
  readonly options: readonly ItemOption[];
  readonly bases: readonly BaseOption[];
  /** Zauber der Regelversion für Zauberschriftrollen */
  readonly scrollSpells: readonly ScrollSpellOption[];
}

export function itemOptionsOf(items: readonly ItemSummary[], t: Translate): Omit<Treasury, 'scrollSpells'> {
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
      ...copyOptionsOf(item),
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

export function copyOptionsOf(item: Pick<ItemSummary, 'mechanics' | 'charges'>): CopyOptions {
  return {
    variants: item.mechanics.variants.map(({ name }) => name),
    spellScroll: item.mechanics.spellScroll === true,
    rolledCharges: rolledStartOf(item),
  };
}

function rolledStartOf(item: Pick<ItemSummary, 'charges'>): string | null {
  const start = item.charges?.start ?? 'full';
  return typeof start === 'object' ? start.dice : null;
}

/** Nach Grad, dann Name: so steht die Liste im Dialog */
export function scrollSpellOptionsOf(
  spells: readonly { readonly id: string; readonly name: string; readonly level: number }[],
): ScrollSpellOption[] {
  return spells
    .map(({ id, name, level }) => ({ id, name, level }))
    .toSorted((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'de'));
}

function metaOf(item: ItemSummary): string {
  const cost = item.cost === null ? [] : [costText(item.cost)];
  const weight = item.weight === null || item.weight === 0 ? [] : [weightText(item.weight * item.bundle)];
  return [...cost, ...weight].join(' · ');
}
