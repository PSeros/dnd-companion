import { joinWrappedLines } from '../text/markdown';
import type { TableCell } from './pdfLines';

type Row = (string | undefined)[];

export interface TableLine {
  /** Spalte bzw. Seite – eine Tabelle kann über einen Spalten- oder Seitenwechsel laufen */
  readonly flow: string;
  readonly cells: readonly TableCell[];
}

/**
 * Baut aus den Zeilen eines Tabellenblocks eine Markdown-Tabelle. Spalten ergeben sich pro Spalte/Seite aus den
 * x-Positionen der Zeile mit den meisten Zellen; umbrochene Zellen (Zeilen ohne erste Spalte) und mehrzeilige fette
 * Kopfzeilen werden zusammengeführt, wiederholte Kopfzeilen nach einem Spalten- oder Seitenwechsel entfallen.
 */
export function markdownTable(lines: readonly TableLine[]): string[] {
  const [first, ...continuations] = splitByFlow(lines).map(alignedPart);
  if (first === undefined) {
    return [];
  }
  const width = Math.max(first.header.length, ...continuations.map((part) => part.width));
  const body = [first, ...continuations].flatMap((part) => part.body);
  return [first.header, Array.from({ length: width }, () => '---'), ...body].map(
    (row) => `| ${Array.from({ length: width }, (_, index) => row[index] ?? '').join(' | ')} |`,
  );
}

function splitByFlow(lines: readonly TableLine[]): TableLine[][] {
  const parts: TableLine[][] = [];
  for (const line of lines) {
    const part = parts.at(-1);
    if (part !== undefined && part[0]?.flow === line.flow) {
      part.push(line);
    } else {
      parts.push([line]);
    }
  }
  return parts;
}

function alignedPart(lines: readonly TableLine[]): { header: Row; body: Row[]; width: number } {
  const rows = lines.map((line) => line.cells);
  const anchors = columnAnchors(rows);
  const headerCount = rows.findIndex((row) => !row.every((cell) => cell.bold));
  const headerRows = headerCount === -1 ? rows : rows.slice(0, Math.max(headerCount, 1));
  return {
    header: mergeRows(headerRows.map((row) => aligned(row, anchors))),
    body: rows
      .slice(headerRows.length)
      .filter((row) => !row.every((cell) => cell.bold))
      .map((row) => aligned(row, anchors))
      .reduce<Row[]>(appendOrContinue, []),
    width: anchors.length,
  };
}

/** Spaltenanfänge aus der breitesten Datenzeile – Kopfzellen sind oft zentriert und taugen nicht als Maß. */
function columnAnchors(rows: readonly (readonly TableCell[])[]): number[] {
  const dataRows = rows.filter((row) => !row.every((cell) => cell.bold));
  const candidates = dataRows.length > 0 ? dataRows : rows;
  const widest = candidates.reduce<readonly TableCell[]>((best, row) => (row.length > best.length ? row : best), []);
  return widest.map((cell) => cell.left);
}

function aligned(cells: readonly TableCell[], anchors: readonly number[]): Row {
  const row: Row = anchors.map(() => undefined);
  for (const cell of cells.flatMap((candidate) => splitAcrossAnchors(candidate, anchors))) {
    const column = columnOf(cell, anchors);
    row[column] = row[column] === undefined ? cell.text : joinCellText(row[column] ?? '', cell.text);
  }
  return row;
}

const ANCHOR_TOLERANCE = 8;

/** Manche Kopfzeilen stehen als ein Textstück im PDF („Übungsbonus Klassenmerkmale“): ein Wort pro Spalte. */
function splitAcrossAnchors(cell: TableCell, anchors: readonly number[]): TableCell[] {
  const covered = anchors.filter((anchor) => anchor >= cell.left - ANCHOR_TOLERANCE && anchor < cell.right);
  const words = cell.text.split(' ');
  if (!cell.bold || covered.length < 2 || words.length !== covered.length) {
    return [cell];
  }
  return words.map((text, index) => ({
    ...cell,
    left: covered[index] ?? cell.left,
    right: covered[index] ?? cell.left,
    text,
  }));
}

/** Linksbündige Zellen treffen einen Spaltenanfang; zentrierte (z. B. Kopfzeilen) zählen nach ihrer Mitte. */
function columnOf(cell: TableCell, anchors: readonly number[]): number {
  const exact = anchors.findIndex((anchor) => Math.abs(anchor - cell.left) <= ANCHOR_TOLERANCE);
  if (exact !== -1) {
    return exact;
  }
  const center = (cell.left + cell.right) / 2;
  return Math.max(
    0,
    anchors.findLastIndex((anchor) => anchor <= center),
  );
}

/** Fortsetzungszeilen: leere erste Spalte, oder nur die erste Spalte gefüllt (umbrochener Zeilenname). */
function appendOrContinue(rows: Row[], row: Row): Row[] {
  const previous = rows.at(-1);
  const filled = row.filter((cell) => cell !== undefined).length;
  const continues = row[0] === undefined || (filled === 1 && row.length > 1);
  if (previous === undefined || !continues) {
    return [...rows, row];
  }
  return [...rows.slice(0, -1), mergeRows([previous, row])];
}

function mergeRows(rows: readonly Row[]): Row {
  const width = Math.max(0, ...rows.map((row) => row.length));
  return Array.from({ length: width }, (_, column) =>
    rows.reduce<string | undefined>((text, row) => {
      const next = row[column];
      if (next === undefined) {
        return text;
      }
      return text === undefined ? next : joinCellText(text, next);
    }, undefined),
  );
}

function joinCellText(first: string, second: string): string {
  return joinWrappedLines([first, second]);
}
