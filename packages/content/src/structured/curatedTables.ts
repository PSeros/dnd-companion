/**
 * Die meisten Tabellen erkennt der Extraktor selbst. Wo das Layout zu verschachtelt ist, ersetzen von Hand
 * hinterlegte Markdown-Tabellen die erkannten – der Reihe nach, pro Eintrag (Zauber, Zustand …).
 */
export type CuratedTables = Readonly<Record<string, readonly string[]>>;

export class CuratedTableMismatchError extends Error {
  constructor(entry: string, expected: number, found: number) {
    super(`„${entry}“: ${expected} kuratierte Tabelle(n), aber ${found} erkannt – hat sich der SRD-Text geändert?`);
    this.name = 'CuratedTableMismatchError';
  }
}

export const markdownTable = (header: readonly string[], rows: readonly (readonly string[])[]): string =>
  [header, header.map(() => '---'), ...rows].map((cells) => `| ${cells.join(' | ')} |`).join('\n');

export function withCuratedTables(entry: string, lines: readonly string[], curated: readonly string[] = []): string[] {
  if (curated.length === 0) {
    return [...lines];
  }
  const isRow = (index: number) => (lines[index] ?? '').startsWith('|');
  const tableStarts = lines.flatMap((_, index) => (isRow(index) && !isRow(index - 1) ? [index] : []));
  if (tableStarts.length !== curated.length) {
    throw new CuratedTableMismatchError(entry, curated.length, tableStarts.length);
  }
  return lines.flatMap((line, index) => {
    const table = tableStarts.indexOf(index);
    if (table !== -1) {
      return (curated[table] ?? '').split('\n');
    }
    return isRow(index) ? [] : [line];
  });
}

/** Ein Bereich im strukturierten Text (erste und letzte Zeile), den kuratiertes Markdown ersetzt */
export interface CuratedRange {
  readonly from: string;
  readonly to: string;
  readonly markdown: string;
}

export class CuratedRangeNotFoundError extends Error {
  constructor(entry: string, line: string) {
    super(`„${entry}“: Zeile „${line}“ nicht gefunden – hat sich der SRD-Text geändert?`);
    this.name = 'CuratedRangeNotFoundError';
  }
}

/** Für Tabellen, deren Zellen der Extraktor über Spalten oder Seiten verstreut: den ganzen Bereich ersetzen. */
export function withCuratedRanges(
  entry: string,
  lines: readonly string[],
  ranges: readonly CuratedRange[] = [],
): string[] {
  return ranges.reduce<string[]>(
    (current, range) => {
      const start = current.findIndex((line) => line.trim() === range.from);
      const end = current.findIndex((line, index) => index >= start && line.trim() === range.to);
      if (start === -1 || end === -1) {
        throw new CuratedRangeNotFoundError(entry, start === -1 ? range.from : range.to);
      }
      return [...current.slice(0, start), '', ...range.markdown.split('\n'), '', ...current.slice(end + 1)];
    },
    [...lines],
  );
}

/** Kuratierte Tabellen und Bereiche nach Eintrag */
export interface CuratedText {
  readonly tables: CuratedTables;
  readonly ranges: Readonly<Record<string, readonly CuratedRange[]>>;
}

export const NO_CURATED_TEXT: CuratedText = { tables: {}, ranges: {} };

/** Erst die erkannten Tabellen ersetzen, dann die Bereiche */
export function withCuratedText(entry: string, lines: readonly string[], curated: CuratedText): string[] {
  return withCuratedRanges(entry, withCuratedTables(entry, lines, curated.tables[entry]), curated.ranges[entry]);
}
