import type { ClassTable, SpellcastingProgression } from '@dnd/domain';

const HEADER = /^\| Stufe \| Übungsbonus \|/;
const SEPARATOR = /^\|(\s*---\s*\|)+$/;
/** Zauberplatz-Spalten: Die mehrzeilige Überschrift „Zauberplätze pro Zaubergrad“ landet in den Gradzellen. */
const SLOT_LEVEL = /(?<!\S)[1-9]\.?(?!\S)/g;
const LEVELS = 20;

export class ClassTableError extends Error {
  constructor(message: string) {
    super(`Klassentabelle: ${message}`);
    this.name = 'ClassTableError';
  }
}

/**
 * Die Klassentabelle („| Stufe | Übungsbonus | …“) eines Klassenabschnitts. Zerlegt der Extraktor die Kopfzeile
 * nicht sauber, gibt `columns` die Spaltenköpfe vor (kuratiert).
 */
export function parseClassTable(lines: readonly string[], columns?: readonly string[]): ClassTable {
  const start = lines.findIndex((line) => HEADER.test(line));
  if (start === -1) {
    throw new ClassTableError('nicht gefunden');
  }
  const block = tableBlock(lines.slice(start));
  const header = columns ?? cleanHeader(cellsOf(block[0] ?? '').slice(1));
  const rows = block
    .slice(1)
    .filter((line) => !SEPARATOR.test(line))
    .map((line) => cellsOf(line).slice(1));
  assertShape(header, rows);
  return { columns: header, rows };
}

/** Volle, halbe und Paktmagie an den Zauberplatz-Spalten: neun Grade, fünf Grade oder „Grad der Plätze“ */
export function progressionOf(table: ClassTable): SpellcastingProgression | null {
  const slotColumns = table.columns.filter((column) => /^[1-9]\.?$/.test(column)).length;
  if (slotColumns === 9) {
    return 'full';
  }
  if (slotColumns === 5) {
    return 'half';
  }
  return table.columns.includes('Grad der Plätze') ? 'pact' : null;
}

function tableBlock(lines: readonly string[]): string[] {
  const end = lines.findIndex((line) => !line.startsWith('|'));
  return lines.slice(0, end === -1 ? lines.length : end);
}

function cellsOf(row: string): string[] {
  return row
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

function cleanHeader(cells: readonly string[]): string[] {
  return cells.flatMap((cell) => cell.match(SLOT_LEVEL) ?? [cell]).filter((cell) => cell !== '');
}

function assertShape(columns: readonly string[], rows: readonly (readonly string[])[]) {
  if (rows.length !== LEVELS) {
    throw new ClassTableError(`${rows.length} statt ${LEVELS} Stufen`);
  }
  const misfit = rows.find((row) => row.length !== columns.length);
  if (misfit !== undefined) {
    throw new ClassTableError(
      `${columns.length} Spaltenköpfe, aber ${misfit.length} Zellen in „${misfit.join(' | ')}“`,
    );
  }
}
