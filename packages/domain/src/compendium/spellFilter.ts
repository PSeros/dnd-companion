import type { Edition } from '../campaign/edition';
import { sortByRank } from '../shared/sortByRank';
import type { ContentSource } from './contentSource';
import { matchesSearch, namePrefixRank } from './searchText';
import type { Spell, SpellcastingClass, SpellSchool } from './spell';

/** Leere oder fehlende Kriterien schränken nicht ein; Listen bedeuten „eines davon“. */
export interface SpellFilter {
  readonly query?: string;
  readonly edition?: Edition;
  /** z. B. nur Homebrew */
  readonly sources?: readonly ContentSource[];
  readonly levels?: readonly number[];
  readonly schools?: readonly SpellSchool[];
  readonly classes?: readonly SpellcastingClass[];
  readonly ritual?: boolean;
  readonly concentration?: boolean;
}

type Criterion = (spell: Spell, filter: SpellFilter) => boolean;

const CRITERIA: readonly Criterion[] = [
  (spell, filter) => filter.edition === undefined || spell.edition === filter.edition,
  (spell, filter) => anyOf(filter.sources, (source) => spell.source === source),
  (spell, filter) => anyOf(filter.levels, (level) => spell.level === level),
  (spell, filter) => anyOf(filter.schools, (school) => spell.school === school),
  (spell, filter) => anyOf(filter.classes, (spellcastingClass) => spell.classes.includes(spellcastingClass)),
  (spell, filter) => filter.ritual === undefined || spell.ritual === filter.ritual,
  (spell, filter) => filter.concentration === undefined || spell.concentration === filter.concentration,
  (spell, filter) => filter.query === undefined || matchesSearch(spell.name, filter.query),
];

export function filterSpells(spells: readonly Spell[], filter: SpellFilter): readonly Spell[] {
  const matching = spells.filter((spell) => CRITERIA.every((criterion) => criterion(spell, filter)));
  const rank = namePrefixRank(filter.query);
  return sortByRank(matching, (spell) => rank(spell.name), byLevelThenName);
}

function anyOf<T>(wanted: readonly T[] | undefined, matches: (value: T) => boolean): boolean {
  return wanted === undefined || wanted.length === 0 || wanted.some(matches);
}

function byLevelThenName(a: Spell, b: Spell): number {
  return a.level - b.level || a.name.localeCompare(b.name, 'de');
}
