import type { Edition } from '../campaign/edition';
import type { ContentSource } from './contentSource';
import type { CreatureSize } from './creatureSize';
import type { CreatureType, Monster } from './monster';
import { matchesSearch, normalizeSearchText } from './searchText';

/** Leere oder fehlende Kriterien schränken nicht ein; Listen bedeuten „eines davon“. */
export interface MonsterFilter {
  readonly query?: string;
  readonly edition?: Edition;
  readonly sources?: readonly ContentSource[];
  readonly types?: readonly CreatureType[];
  readonly sizes?: readonly CreatureSize[];
  /** Herausforderungsgrad von … bis (einschließlich) */
  readonly minChallenge?: number;
  readonly maxChallenge?: number;
}

type Criterion = (monster: Monster, filter: MonsterFilter) => boolean;

const CRITERIA: readonly Criterion[] = [
  (monster, filter) => filter.edition === undefined || monster.edition === filter.edition,
  (monster, filter) => anyOf(filter.sources, (source) => monster.source === source),
  (monster, filter) => anyOf(filter.types, (type) => monster.type === type),
  (monster, filter) => anyOf(filter.sizes, (size) => monster.sizes.includes(size)),
  (monster, filter) => filter.minChallenge === undefined || monster.challengeRating >= filter.minChallenge,
  (monster, filter) => filter.maxChallenge === undefined || monster.challengeRating <= filter.maxChallenge,
  (monster, filter) => filter.query === undefined || matchesSearch(monster.name, filter.query),
];

export function filterMonsters(monsters: readonly Monster[], filter: MonsterFilter): readonly Monster[] {
  const matching = monsters.filter((monster) => CRITERIA.every((criterion) => criterion(monster, filter)));
  return [...matching].sort(monsterOrder(filter.query));
}

function anyOf<T>(wanted: readonly T[] | undefined, matches: (value: T) => boolean): boolean {
  return wanted === undefined || wanted.length === 0 || wanted.some(matches);
}

/** Namensanfänge zuerst, dann alphabetisch; bei gleichem Namen 2014 vor 2024 */
function monsterOrder(query: string | undefined): (a: Monster, b: Monster) => number {
  const prefix = normalizeSearchText(query ?? '');
  const rank = (monster: Monster) => (prefix !== '' && normalizeSearchText(monster.name).startsWith(prefix) ? 0 : 1);
  return (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'de') || a.edition.localeCompare(b.edition);
}
