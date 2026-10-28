import { paragraphsOf } from '../structured/paragraphs';

const CELL = /\s*\|\s*/;
const LEVEL = /^(\d{1,2})\.?$/;
const WORD = /\p{L}{4,}/u;

/**
 * Liest aus der Klassentabelle, ab welcher Stufe ein Merkmal gilt: Zeilen beginnen mit der Stufe, die erste
 * Zelle mit Wörtern listet die Merkmale. Die Kopfzeilen sind oft mehrzeilig und werden deshalb nicht gebraucht.
 * Zusätze wie „(1 Würfel)“ entfallen; mehrfach genannte Merkmale zählen ab ihrer ersten Stufe.
 */
export function classTableLevels(lines: readonly string[]): ReadonlyMap<string, number> {
  const levels = new Map<string, number>();
  const rows = paragraphsOf(lines)
    .filter((paragraph) => paragraph[0]?.startsWith('|'))
    .flat()
    .map(columnsOf);
  for (const { level, name } of rows.flatMap(featuresOfRow)) {
    if (!levels.has(name)) {
      levels.set(name, level);
    }
  }
  return levels;
}

function featuresOfRow([first = '', ...cells]: readonly string[]): { level: number; name: string }[] {
  const level = LEVEL.exec(first)?.[1];
  const features = cells.find((cell) => WORD.test(cell));
  if (level === undefined || features === undefined) {
    return [];
  }
  return features
    .split(',')
    .map((entry) => ({ level: Number(level), name: entry.replace(/\(.*\)/, '').trim() }))
    .filter((entry) => entry.name !== '');
}

function columnsOf(row: string): string[] {
  return row
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split(CELL)
    .map((cell) => cell.trim());
}
