import { type PdfPage, type Segment, segmentsOf, type TextRun } from './pdfXml';

/** Eine Textzeile in Lesereihenfolge; `flow` trennt Spalten und seitenbreite Tabellen. */
export interface PdfLine {
  readonly flow: string;
  /** Zeile einer seitenbreiten Tabelle */
  readonly fullWidth: boolean;
  readonly top: number;
  readonly left: number;
  readonly right: number;
  readonly size: number;
  readonly segments: readonly Segment[];
  /** Überschriftenebene (1 = größte Schrift) oder null für Fließtext */
  readonly heading: number | null;
  /** Tabellenzeile (seitenbreit oder in Tabellenschrift); die Textstücke sind die Zellen */
  readonly cells: readonly TableCell[] | null;
  /** Fette, schwarze Zeile in größerer Schrift: Tabellen- oder Kastentitel */
  readonly caption: boolean;
  /** Zeile eines Werteblocks: Kopfangaben (RK, TP, Attribute …) oder Text der Merkmale und Aktionen */
  readonly statBlock: 'fields' | 'text' | null;
}

export interface TableCell {
  readonly left: number;
  readonly right: number;
  readonly text: string;
  readonly bold: boolean;
}

export interface DocumentStyle {
  readonly bodySize: number;
  readonly headingLevels: ReadonlyMap<number, number>;
}

/** Fußzeilen (Seitenzahl, Dokumenttitel) stehen im unteren Seitenrand; Text reicht im SRD 5.2.1 bis 94 % hinab. */
const FOOTER_ZONE = 0.945;
const ROW_TOLERANCE = 4;
const BLACK = '#000000';
const STAT_BLOCK_RED = '#540000';

export function contentRuns(page: PdfPage): TextRun[] {
  return page.runs.filter((run) => run.top < page.height * FOOTER_ZONE && segmentsOf(run.html).length > 0);
}

/** Fließtext = häufigste Schriftgröße; Überschriften sind größer und farbig, die Ebene folgt der Größe. */
export function documentStyle(pages: readonly PdfPage[]): DocumentStyle {
  const weights = new Map<number, number>();
  const runs = pages.flatMap(contentRuns);
  for (const run of runs) {
    weights.set(run.font.size, (weights.get(run.font.size) ?? 0) + run.html.length);
  }
  const bodySize = [...weights].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 0;
  const headingSizes = [...new Set(runs.filter((run) => isHeadingRun(run, bodySize)).map((run) => run.font.size))];
  const levels = headingSizes.sort((a, b) => b - a).map((size, index): [number, number] => [size, index + 1]);
  return { bodySize, headingLevels: new Map(levels) };
}

function isHeadingRun(run: TextRun, bodySize: number): boolean {
  return run.font.size >= bodySize + 2 && run.font.color !== BLACK;
}

/** Zeilen einer Seite: erst Spaltenblöcke (links, dann rechts), seitenbreite Tabellen als eigene Blöcke. */
export function pageLines(page: PdfPage, style: DocumentStyle): PdfLine[] {
  const rows = groupByTop(contentRuns(page));
  const middle = page.width / 2;
  return bands(rows, fullWidthFlags(rows, middle, style.bodySize), style.bodySize).flatMap((band, index) =>
    band.full
      ? band.rows.map((row) => toLine(row, { flow: `${page.number}-full${index}`, fullWidth: true }, style))
      : [0, 1].flatMap((column) =>
          groupByTop(band.rows.flat().filter((run) => columnOf(run, middle) === column)).map((row) =>
            toLine(row, { flow: `${page.number}-col${column}`, fullWidth: false }, style),
          ),
        ),
  );
}

function columnOf(run: TextRun, middle: number): number {
  return run.left < middle - 10 ? 0 : 1;
}

function groupByTop(runs: readonly TextRun[]): TextRun[][] {
  const rows: TextRun[][] = [];
  for (const run of [...runs].sort((a, b) => a.top - b.top || a.left - b.left)) {
    const row = rows.at(-1);
    const first = row?.[0];
    if (
      row !== undefined &&
      first !== undefined &&
      (run.top - first.top <= ROW_TOLERANCE || row.some((other) => isSmallCaps(run, other)))
    ) {
      row.push(run);
    } else {
      rows.push([run]);
    }
  }
  return rows;
}

/** Kapitälchen („S“ + „tä“) stehen in kleinerer Schrift tiefer, enden aber auf derselben Grundlinie. */
function isSmallCaps(run: TextRun, capital: TextRun): boolean {
  return run.font.size < capital.font.size && Math.abs(run.top + run.height - (capital.top + capital.height)) <= 1;
}

/** Wie weit eine Tabelle vom Textrand ihrer Spalte eingerückt sein darf */
const TABLE_INSET = 12;

interface RowHalves {
  readonly left: readonly TextRun[];
  readonly right: readonly TextRun[];
}

/**
 * Seitenbreit: ein Textstück überspannt den Spaltenzwischenraum, oder beide Spalten enthalten Zeilen derselben
 * Tabelle. Zwei eigenständige Tabellen nebeneinander erkennt man daran, dass die linke vor der Seitenmitte endet
 * und die rechte am Textrand der rechten Spalte beginnt – eine seitenbreite Tabelle setzt dort nur ihre Spalten fort.
 */
function fullWidthFlags(rows: readonly TextRun[][], middle: number, bodySize: number): boolean[] {
  const halves = rows.map((row): RowHalves => ({
    left: row.filter((run) => run.left < middle - 10),
    right: row.filter((run) => run.left >= middle - 10),
  }));
  const crossing = rows.map((row) => crossesGutter(row, middle));
  const paired = halves.map(({ left, right }) => isTableRow(left, bodySize) && isTableRow(right, bodySize));
  const rightMargin = mostCommonLeft(halves.flatMap((half) => half.right).filter((run) => run.font.size === bodySize));
  const sideBySide = new Set(
    consecutiveBlocks(paired)
      .filter((block) => {
        const extent = rightColumnTable(halves, block, bodySize);
        const leftParts = extent.flatMap((index) => halves[index]?.left ?? []);
        const rightParts = extent.flatMap((index) => halves[index]?.right ?? []);
        return (
          !extent.some((index) => crossing[index]) &&
          leftParts.every((run) => run.left + run.width <= middle) &&
          Math.abs(Math.min(...rightParts.map((run) => run.left)) - rightMargin) <= TABLE_INSET
        );
      })
      .flat(),
  );
  return rows.map((_, index) => crossing[index] === true || (paired[index] === true && !sideBySide.has(index)));
}

function crossesGutter(row: readonly TextRun[], middle: number): boolean {
  return row.some((run) => run.left < middle - 10 && run.left + run.width > middle + 10);
}

/**
 * Zeilenindizes der Tabelle in der rechten Spalte um einen Block herum – ihre Kopfzeile steht oft nicht auf Höhe
 * einer linken Zeile.
 */
function rightColumnTable(halves: readonly RowHalves[], block: readonly number[], bodySize: number): number[] {
  const continues = (index: number) => {
    const right = halves[index]?.right;
    return right !== undefined && (right.length === 0 || isTableRow(right, bodySize));
  };
  let first = block[0] ?? 0;
  let last = block.at(-1) ?? first;
  while (continues(first - 1)) first -= 1;
  while (continues(last + 1)) last += 1;
  return Array.from({ length: last - first + 1 }, (_, offset) => first + offset);
}

/** Häufigster Zeilenanfang; NaN ohne Text, damit kein Vergleich damit zutrifft */
function mostCommonLeft(runs: readonly TextRun[]): number {
  const counts = new Map<number, number>();
  for (const run of runs) {
    counts.set(Math.round(run.left), (counts.get(Math.round(run.left)) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? Number.NaN;
}

/** Indizes zusammenhängender wahrer Werte, z. B. [t, t, f, t] → [[0, 1], [3]] */
function consecutiveBlocks(flags: readonly boolean[]): number[][] {
  const blocks: number[][] = [];
  flags.forEach((flag, index) => {
    if (!flag) {
      return;
    }
    const block = blocks.at(-1);
    if (block !== undefined && block.at(-1) === index - 1) {
      block.push(index);
    } else {
      blocks.push([index]);
    }
  });
  return blocks;
}

/**
 * Tabellenschrift ist kleiner als Fließtext; Zeilen mit Einleitungen („Zeitaufwand:“) sind Kopfdaten, keine Tabelle –
 * außer die ganze Zeile ist fett, dann ist es ein Tabellenkopf („Erbe: | 1. Stufe | 3. Stufe“).
 */
function isTableRow(row: readonly TextRun[], bodySize: number): boolean {
  const first = [...row].sort((a, b) => a.left - b.left)[0];
  return (
    first !== undefined &&
    !row.some((run) => isStatBlockRun(run, bodySize)) &&
    row.every((run) => run.font.size < bodySize) &&
    (!startsWithRunIn(segmentsOf(first.html)) || isBoldHeader(row))
  );
}

/**
 * Werteblöcke haben eine eigene Schrift: im SRD 5.2.1 Optima und Dunkelrot, kleiner als Fließtext (aber keine
 * Tabelle), im SRD 5.1 schwarze Calibri in genau der Größe des Fließtexts.
 */
function isStatBlockRun(run: TextRun, bodySize: number): boolean {
  return (
    run.font.family.includes('Optima') ||
    run.font.color === STAT_BLOCK_RED ||
    (run.font.family.includes('Calibri') && run.font.color === BLACK && run.font.size === bodySize)
  );
}

function statBlockOf(runs: readonly TextRun[], bodySize: number): PdfLine['statBlock'] {
  if (runs.some((run) => run.font.color === STAT_BLOCK_RED)) {
    return 'fields';
  }
  return runs.some((run) => isStatBlockRun(run, bodySize)) ? 'text' : null;
}

function isBoldHeader(row: readonly TextRun[]): boolean {
  return (
    row.length > 1 &&
    row.every((run) => segmentsOf(run.html).every((segment) => segment.bold || segment.text.trim() === ''))
  );
}

interface Band {
  readonly full: boolean;
  readonly rows: TextRun[][];
}

/**
 * Einzelne „seitenbreite“ Zeilen sind meist Zufall; erst ab zwei aufeinanderfolgenden gilt ein Block als Tabelle.
 * Angrenzende Zeilen in Tabellenschrift (mehrzeilige Kopf- oder Zellentexte) gehören mit dazu.
 */
function bands(rows: readonly TextRun[][], flags: readonly boolean[], bodySize: number): Band[] {
  const full = flags.map((flag, index) => flag && (flags[index - 1] === true || flags[index + 1] === true));
  for (let changed = true; changed;) {
    changed = false;
    rows.forEach((row, index) => {
      if (!full[index] && isTableRow(row, bodySize) && (full[index - 1] === true || full[index + 1] === true)) {
        full[index] = true;
        changed = true;
      }
    });
  }
  const result: Band[] = [];
  rows.forEach((row, index) => {
    const band = result.at(-1);
    if (band !== undefined && band.full === full[index]) {
      band.rows.push(row);
    } else {
      result.push({ full: full[index] ?? false, rows: [row] });
    }
  });
  return result;
}

function toLine(
  row: readonly TextRun[],
  placement: Pick<PdfLine, 'flow' | 'fullWidth'>,
  style: DocumentStyle,
): PdfLine {
  const sorted = [...row].sort((a, b) => a.left - b.left);
  const firstContent = sorted.findIndex((run) => segmentsOf(run.html).some((segment) => segment.text.trim() !== ''));
  const runs = sorted.slice(Math.max(0, firstContent));
  const size = Math.max(...runs.map((run) => run.font.size));
  const headingRun = runs.every((run) => isHeadingRun(run, style.bodySize));
  const segments = joinRuns(runs);
  const table = placement.fullWidth || isTableRow(runs, style.bodySize);
  return {
    ...placement,
    top: Math.min(...runs.map((run) => run.top)),
    left: runs[0]?.left ?? 0,
    right: Math.max(...runs.map((run) => run.left + run.width)),
    size,
    segments,
    heading: headingRun ? (style.headingLevels.get(size) ?? null) : null,
    cells: table ? cellsOf(runs) : null,
    caption:
      !headingRun &&
      !table &&
      size > style.bodySize &&
      segments.every((segment) => segment.bold || segment.text.trim() === ''),
    statBlock: statBlockOf(runs, style.bodySize),
  };
}

/** Fett gesetzter Anfang mit Doppelpunkt oder Punkt, z. B. „Zeitaufwand:“ – eine Einleitung, keine Tabelle. */
export function startsWithRunIn(segments: readonly Segment[]): boolean {
  const [first] = segments;
  return first !== undefined && first.bold && /[:.]$/.test(first.text.trim());
}

const CELL_GAP = 6;

function cellsOf(runs: readonly TextRun[]): TableCell[] {
  const cells: { left: number; right: number; text: string; bold: boolean }[] = [];
  for (const piece of runs.flatMap((run) =>
    splitSpacedRun(run).map((cell, index) => ({ ...cell, split: index > 0 })),
  )) {
    const cell = cells.at(-1);
    if (cell !== undefined && !piece.split && piece.left - cell.right <= CELL_GAP) {
      cell.text += piece.text;
      cell.right = piece.right;
      cell.bold &&= piece.bold;
    } else {
      cells.push({ left: piece.left, right: piece.right, text: piece.text, bold: piece.bold });
    }
  }
  return cells
    .map((cell) => ({ ...cell, text: cell.text.replace(/\s+/g, ' ').trim() }))
    .filter((cell) => cell.text !== '');
}

const NUMERIC_TOKEN = /^[+−-]?\d*[.,]?\d*\.?$|^−$/;

/**
 * Zahlenreihen stehen manchmal als ein Textstück mit doppelten Leerzeichen im PDF („4  3  3  1“). Die Zahlen
 * werden zu eigenen Zellen; ihre Position wird anteilig aus der Zeichenposition geschätzt.
 */
function splitSpacedRun(run: TextRun): TableCell[] {
  const segments = segmentsOf(run.html);
  const text = segments.map((segment) => segment.text).join('');
  const bold = segments.every((segment) => segment.bold || segment.text.trim() === '');
  const pieces = [...text.matchAll(/\S+/g)];
  if (pieces.length < 2 || !pieces.every((piece) => NUMERIC_TOKEN.test(piece[0]))) {
    return [{ left: run.left, right: run.left + run.width, text, bold }];
  }
  const width = (offset: number) => run.left + (run.width * offset) / text.length;
  return pieces.map((piece) => ({
    left: width(piece.index),
    right: width(piece.index + piece[0].length),
    text: piece[0],
    bold,
  }));
}

/** Benachbarte Textstücke ohne Leerzeichen dazwischen (z. B. Tabellenzellen) bekommen eines. */
function joinRuns(runs: readonly TextRun[]): Segment[] {
  return runs.flatMap((run, index) => {
    const segments = segmentsOf(run.html);
    const previous = runs[index - 1];
    const needsSpace =
      previous !== undefined &&
      run.left - (previous.left + previous.width) > 2 &&
      !/\s$/.test(previous.html.replace(/<[^>]+>/g, '')) &&
      !/^\s/.test(segments[0]?.text ?? '');
    return needsSpace ? [{ text: ' ', bold: false }, ...segments] : segments;
  });
}
