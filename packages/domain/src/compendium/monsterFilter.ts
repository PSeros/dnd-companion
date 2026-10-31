import type { Edition } from '../campaign/edition';
import type { ContentSource } from './contentSource';
import type { CreatureSize } from './creatureSize';
import { type CreatureType, type Monster, MOVEMENT_MODES, type MovementMode } from './monster';
import { matchesSearch, normalizeSearchText } from './searchText';

/** Wonach das Bestiarium die Fortbewegung filtert: nur normale Bewegung, jede andere Bewegungsart und Schweben */
export const MOVEMENT_FILTERS = ['walkOnly', 'fly', 'hover', 'swim', 'climb', 'burrow'] as const;
export type MovementFilter = (typeof MOVEMENT_FILTERS)[number];

/** Leere oder fehlende Kriterien schränken nicht ein; Listen bedeuten „eines davon“. */
export interface MonsterFilter {
  readonly query?: string;
  readonly edition?: Edition;
  readonly sources?: readonly ContentSource[];
  readonly types?: readonly CreatureType[];
  readonly sizes?: readonly CreatureSize[];
  readonly movements?: readonly MovementFilter[];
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
  (monster, filter) => anyOf(filter.movements, (movement) => canMove(monster, movement)),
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

function canMove(monster: Monster, movement: MovementFilter): boolean {
  switch (movement) {
    case 'walkOnly':
      return MOVEMENT_MODES.every((mode) => mode === 'walk' || !hasSpeed(monster, mode));
    case 'hover':
      return monster.hover;
    default:
      return hasSpeed(monster, movement);
  }
}

function hasSpeed(monster: Monster, mode: MovementMode): boolean {
  return (monster.speeds[mode] ?? 0) > 0;
}

/** Namensanfänge zuerst, dann alphabetisch; bei gleichem Namen 2014 vor 2024 */
function monsterOrder(query: string | undefined): (a: Monster, b: Monster) => number {
  const prefix = normalizeSearchText(query ?? '');
  const rank = (monster: Monster) => (prefix !== '' && normalizeSearchText(monster.name).startsWith(prefix) ? 0 : 1);
  return (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, 'de') || a.edition.localeCompare(b.edition);
}
