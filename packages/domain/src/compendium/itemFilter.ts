import type { Edition } from '../campaign/edition';
import type { ContentSource } from './contentSource';
import type { Item, ItemCategory, ItemRarity } from './item';
import { matchesSearch, normalizeSearchText } from './searchText';

/** Leere oder fehlende Kriterien schränken nicht ein; Listen bedeuten „eines davon“. */
export interface ItemFilter {
  readonly query?: string;
  readonly edition?: Edition;
  readonly sources?: readonly ContentSource[];
  readonly categories?: readonly ItemCategory[];
  readonly rarities?: readonly ItemRarity[];
  /** true = nur magische, false = nur nichtmagische Gegenstände */
  readonly magic?: boolean;
  readonly attunement?: boolean;
}

type Criterion = (item: Item, filter: ItemFilter) => boolean;

const CRITERIA: readonly Criterion[] = [
  (item, filter) => filter.edition === undefined || item.edition === filter.edition,
  (item, filter) => anyOf(filter.sources, (source) => item.source === source),
  (item, filter) => anyOf(filter.categories, (category) => item.category === category),
  (item, filter) => anyOf(filter.rarities, (rarity) => item.rarity === rarity),
  (item, filter) => filter.magic === undefined || (item.rarity !== null) === filter.magic,
  (item, filter) => filter.attunement === undefined || item.attunement === filter.attunement,
  (item, filter) => filter.query === undefined || matchesSearch(item.name, filter.query),
];

export function filterItems(items: readonly Item[], filter: ItemFilter): readonly Item[] {
  const matching = items.filter((item) => CRITERIA.every((criterion) => criterion(item, filter)));
  return [...matching].sort(itemOrder(filter.query));
}

function anyOf<T>(wanted: readonly T[] | undefined, matches: (value: T) => boolean): boolean {
  return wanted === undefined || wanted.length === 0 || wanted.some(matches);
}

/** Namensanfänge zuerst, dann alphabetisch; bei gleichem Namen 2014 vor 2024 */
function itemOrder(query: string | undefined): (a: Item, b: Item) => number {
  const prefix = normalizeSearchText(query ?? '');
  const rank = (item: Item) => (prefix !== '' && normalizeSearchText(item.name).startsWith(prefix) ? 0 : 1);
  return (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'de') || a.edition.localeCompare(b.edition);
}
