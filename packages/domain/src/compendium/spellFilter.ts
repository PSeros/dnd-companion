import type { Edition } from '../campaign/edition';
import type { ContentSource } from './contentSource';
import { matchesSearch, normalizeSearchText } from './searchText';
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
  return [...matching].sort(spellOrder(filter.query));
}

function anyOf<T>(wanted: readonly T[] | undefined, matches: (value: T) => boolean): boolean {
  return wanted === undefined || wanted.length === 0 || wanted.some(matches);
}

function spellOrder(query: string | undefined): (a: Spell, b: Spell) => number {
  const prefix = normalizeSearchText(query ?? '');
  const rank = (spell: Spell) => (prefix !== '' && normalizeSearchText(spell.name).startsWith(prefix) ? 0 : 1);
  return (a, b) => rank(a) - rank(b) || a.level - b.level || a.name.localeCompare(b.name, 'de');
}
