export type CoreTrait =
  'primaryAbility' | 'hitDie' | 'savingThrows' | 'skills' | 'weapons' | 'tools' | 'armor' | 'equipment';

/** Zeilen der Tabelle „Hauptmerkmale“ (SRD 5.2.1) mit dem Anfang ihres Namens */
const NAME_STARTS: readonly (readonly [CoreTrait, string])[] = [
  ['primaryAbility', 'Hauptattribut'],
  ['hitDie', 'Trefferpunktewürfel'],
  ['savingThrows', 'Rettungswürfe'],
  ['skills', 'Fertigkeiten'],
  ['weapons', 'Übung im Umgang mit Waffen'],
  ['tools', 'Übung im Umgang mit Werkzeug'],
  ['armor', 'Rüstungsvertrautheit'],
  ['equipment', 'Anfangsausrüstung'],
];

/** Die Tabelle beginnt mit dieser Zeile. */
export const FIRST_CORE_TRAIT = 'Hauptattribut';

const SEPARATOR = /^\|(\s*---\s*\|)+$/;
const CONTINUATION = /^\p{Ll}/u;
const PROFICIENCY = 'Übung im Umgang';

/**
 * Die zweispaltige Tabelle „Hauptmerkmale der Klasse“. Im PDF umbrechen lange Namen in eine weitere Zeile, die mit
 * Kleinbuchstaben beginnt („Fertigkeiten, in“ + „denen du geübt bist“); solche Zeilen gehören zur vorigen. Manchmal
 * fehlt der Rest des Namens ganz – dann zählt der Anfang, und bei „Übung im Umgang“ die Reihenfolge: erst Waffen,
 * dann Werkzeug.
 */
export function coreTraitsOf(rows: readonly string[]): ReadonlyMap<CoreTrait, string> {
  const traits = new Map<CoreTrait, string>();
  for (const { name, value } of mergedRows(rows)) {
    const trait = traitNamed(name, traits);
    if (trait !== null) {
      traits.set(trait, value);
    }
  }
  return traits;
}

function mergedRows(rows: readonly string[]): { name: string; value: string }[] {
  const merged: { name: string; value: string }[] = [];
  for (const [name = '', value = ''] of rows.filter((row) => !SEPARATOR.test(row)).map(cellsOf)) {
    const previous = merged.at(-1);
    if (previous !== undefined && (name === '' || CONTINUATION.test(name))) {
      previous.name = `${previous.name} ${name}`.trim();
      previous.value = joinValue(previous.value, value);
    } else {
      merged.push({ name, value });
    }
  }
  return merged;
}

function traitNamed(name: string, found: ReadonlyMap<CoreTrait, string>): CoreTrait | null {
  if (name === PROFICIENCY) {
    return found.has('weapons') ? 'tools' : 'weapons';
  }
  return NAME_STARTS.find(([, start]) => name.startsWith(start))?.[0] ?? null;
}

/** Silbentrennung („Kriegswaf-“ + „fen“) wird zusammengezogen. */
function joinValue(text: string, next: string): string {
  if (next === '') {
    return text;
  }
  return /\p{Ll}-$/u.test(text) ? `${text.slice(0, -1)}${next}` : `${text} ${next}`;
}

function cellsOf(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}
