import { documentStyle, type PdfLine, pageLines, startsWithRunIn } from './pdfLines';
import { markdownTable, type TableLine } from './tableLayout';
import type { PdfPage } from './pdfXml';

const PARAGRAPH_END = /[.:!?)]$/;
const SHORT_LINE_TOLERANCE = 25;
const INDENT = 6;
const PARAGRAPH_GAP = 1.6;
const BULLET = '•';

/**
 * Wandelt das Seitenlayout in strukturierten Text: Überschriften als `#`-Zeilen, fett gesetzte Einleitungen
 * („Dunkelsicht:“) als `**…**`, Tabellenzeilen als `| Zelle | Zelle |`, Absätze durch Leerzeilen getrennt;
 * umbrochene Zeilen bleiben einzelne Zeilen.
 */
export function structuredText(pages: readonly PdfPage[]): string {
  const style = documentStyle(pages);
  const lines = absorbCellContinuations(
    joinWrappedRunIns(pages.flatMap((page) => pageLines(page, style)).filter((line) => plainText(line) !== '')),
  );
  return `${renderTables(renderLines(lines))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()}\n`;
}

/**
 * Zeilen als Text mit Leerzeilen zwischen Absätzen; Tabellenzeilen bleiben vorerst Rohdaten (siehe renderTables).
 * Folgt auf einen Werteblock ohne Überschrift dazwischen Fließtext, trennt ihn `---` davon ab.
 */
function renderLines(lines: readonly PdfLine[]): string[] {
  const geometry = flowGeometry(lines);
  const state: RenderState = { output: [], paragraphStart: undefined, statBlock: 'none' };
  lines.forEach((line, index) => {
    const previous = lines[index - 1];
    if (line.cells !== null) {
      state.output.push(
        ...(previous === undefined || previous.cells === null ? ['', TABLE_START] : []),
        JSON.stringify({ flow: line.flow, cells: line.cells }),
      );
    } else if (previous !== undefined && mergesIntoHeading(previous, line)) {
      state.output[state.output.length - 1] = `${state.output.at(-1)} ${plainText(line)}`;
    } else {
      renderTextLine(state, { previous, line, geometry });
    }
  });
  return state.output;
}

interface RenderState {
  readonly output: string[];
  paragraphStart: PdfLine | undefined;
  statBlock: StatBlockState;
}

function renderTextLine(
  state: RenderState,
  context: { previous: PdfLine | undefined; line: PdfLine; geometry: ReadonlyMap<string, FlowGeometry> },
): void {
  const { previous, line, geometry } = context;
  const endsStatBlock = state.statBlock === 'open' && isPlainLine(line) && line.statBlock === null;
  if (endsStatBlock) {
    state.output.push('', STAT_BLOCK_END);
  }
  const paragraphStart = state.paragraphStart;
  if (previous === undefined || endsStatBlock || startsParagraph({ previous, line, paragraphStart, geometry })) {
    state.output.push('');
    state.paragraphStart = line;
  }
  state.output.push(render(line));
  state.statBlock = nextStatBlockState(state.statBlock, line);
}

/** Weder Tabelle noch Überschrift noch Titel */
function isPlainLine(line: PdfLine): boolean {
  return line.cells === null && line.heading === null && !line.caption;
}

const STAT_BLOCK_END = '---';

/** `heading` nach einer Überschrift, `first` nach der ersten Zeile in Werteblockschrift, `open` im Werteblock */
type StatBlockState = 'none' | 'heading' | 'first' | 'open';

/**
 * Ein Werteblock beginnt direkt nach seiner Überschrift (dem Namen der Kreatur) und hat mehr als eine Zeile; dieselbe
 * Schrift kommt auch in Kästen im Fließtext und vereinzelt in Typzeilen vor. Zwischenüberschriften und -titel
 * („Aktionen“) unterbrechen ihn nicht.
 */
function nextStatBlockState(state: StatBlockState, line: PdfLine): StatBlockState {
  if (line.heading !== null) {
    return 'heading';
  }
  if (line.caption) {
    return state;
  }
  if (line.statBlock === null || state === 'none') {
    return 'none';
  }
  return state === 'heading' ? 'first' : 'open';
}

const TABLE_START = '\u0000table';

/** Mindestabstand vom Tabellenanfang, ab dem eine Fließtextzeile als umbrochene Zelle gilt */
const CELL_CONTINUATION_INDENT = 25;

/**
 * Lange Zellen brechen manchmal in Fließtextschrift um. Eine Zeile direkt unter einer Tabellenzeile, die deutlich
 * rechts vom Tabellenanfang beginnt, setzt deshalb eine Zelle fort, statt die Tabelle zu beenden.
 */
function absorbCellContinuations(lines: readonly PdfLine[]): PdfLine[] {
  const result: PdfLine[] = [];
  for (const line of lines) {
    const previous = result.at(-1);
    result.push(previous !== undefined && continuesCell(previous, line) ? asCellLine(line) : line);
  }
  return result;
}

function continuesCell(previous: PdfLine, line: PdfLine): boolean {
  const tableLeft = previous.cells?.[0]?.left;
  return (
    tableLeft !== undefined &&
    previous.flow === line.flow &&
    line.left > tableLeft + CELL_CONTINUATION_INDENT &&
    isPlainBodyLine(line)
  );
}

/**
 * Lange fette Einleitungen brechen um („Legendäre Resistenz (3-mal täglich, im Hort 4-mal“ + „täglich):“). Eine ganz
 * fette Zeile ohne Doppelpunkt gehört dann zur Einleitung der nächsten Zeile.
 */
function joinWrappedRunIns(lines: readonly PdfLine[]): PdfLine[] {
  const result: PdfLine[] = [];
  for (const line of lines) {
    const previous = result.at(-1);
    if (previous !== undefined && continuesRunIn(previous, line)) {
      result[result.length - 1] = withLabelStart(previous, line);
    } else {
      result.push(line);
    }
  }
  return result;
}

function continuesRunIn(previous: PdfLine, line: PdfLine): boolean {
  return previous.flow === line.flow && isUnfinishedLabel(previous) && startsWithLowercaseRunIn(line);
}

/** Ganz fett und ohne abschließenden Doppelpunkt oder Punkt */
function isUnfinishedLabel(line: PdfLine): boolean {
  return (
    isPlainLine(line) &&
    line.segments.every((segment) => segment.bold || segment.text.trim() === '') &&
    !/[:.]$/.test(plainText(line))
  );
}

function startsWithLowercaseRunIn(line: PdfLine): boolean {
  return (
    line.heading === null && startsWithRunIn(line.segments) && /^\p{Ll}/u.test(line.segments[0]?.text.trim() ?? '')
  );
}

function withLabelStart(start: PdfLine, line: PdfLine): PdfLine {
  const [label, ...rest] = line.segments;
  const text = `${plainText(start)} ${label?.text.trim() ?? ''} `;
  return { ...line, segments: [{ text, bold: true }, ...rest] };
}

function isPlainBodyLine(line: PdfLine): boolean {
  return (
    line.cells === null &&
    line.heading === null &&
    !line.caption &&
    !plainText(line).startsWith(BULLET) &&
    !startsWithRunIn(line.segments)
  );
}

function asCellLine(line: PdfLine): PdfLine {
  return { ...line, cells: [{ left: line.left, right: line.right, text: plainText(line), bold: false }] };
}

/** Tabellenzeilen werden erst gesammelt und dann als Ganzes ausgerichtet. */
function renderTables(output: readonly string[]): string[] {
  const result: string[] = [];
  let table: TableLine[] | null = null;
  for (const entry of output) {
    if (entry === TABLE_START) {
      table = [];
    } else if (table !== null && entry.startsWith('{')) {
      table.push(JSON.parse(entry) as TableLine);
    } else {
      if (table !== null) {
        result.push(...renderTableBlock(table), '');
        table = null;
      }
      result.push(entry);
    }
  }
  return table === null ? result : [...result, ...renderTableBlock(table)];
}

/**
 * Längere einzellige Zeilen in Tabellenschrift am linken Tabellenrand sind Fließtext (z. B. Kästen am Rand) und
 * trennen Tabellen; weiter rechts setzen sie eine Zelle fort, fett sind sie ein Tabellenkopf. Ein Abschnitt ohne
 * mehrspaltige Zeile ist ebenfalls Text.
 */
const PROSE_CELL_LENGTH = 30;

function renderTableBlock(lines: readonly TableLine[]): string[] {
  const isProse = proseDetector(lines);
  const parts: { prose: boolean; lines: TableLine[] }[] = [];
  for (const line of lines) {
    const part = parts.at(-1);
    if (part !== undefined && part.prose === isProse(line)) {
      part.lines.push(line);
    } else {
      parts.push({ prose: isProse(line), lines: [line] });
    }
  }
  return parts.flatMap((part) => {
    const asText = part.prose || part.lines.every((line) => line.cells.length <= 1);
    return asText
      ? ['', ...part.lines.map((line) => line.cells.map((cell) => cell.text).join(' ')), '']
      : ['', ...markdownTable(part.lines), ''];
  });
}

function proseDetector(lines: readonly TableLine[]): (line: TableLine) => boolean {
  const lefts = new Map<string, number>();
  for (const cell of lines.flatMap((line) => line.cells.map((candidate) => ({ flow: line.flow, ...candidate })))) {
    lefts.set(cell.flow, Math.min(lefts.get(cell.flow) ?? cell.left, cell.left));
  }
  return (line) => {
    const [cell, ...more] = line.cells;
    return (
      cell !== undefined &&
      more.length === 0 &&
      !cell.bold &&
      cell.text.length > PROSE_CELL_LENGTH &&
      cell.left - (lefts.get(line.flow) ?? cell.left) < CELL_CONTINUATION_INDENT
    );
  };
}

interface FlowGeometry {
  readonly left: number;
  readonly right: number;
}

/**
 * Ränder einer Spalte nach ihrem Fließtext: links der häufigste Zeilenanfang, rechts das weiteste Zeilenende.
 * Tabellen und Überschriften ragen oft darüber hinaus und zählen nicht.
 */
function flowGeometry(lines: readonly PdfLine[]): ReadonlyMap<string, FlowGeometry> {
  const byFlow = new Map<string, PdfLine[]>();
  for (const line of lines.filter(
    (candidate) => candidate.heading === null && candidate.cells === null && !candidate.caption,
  )) {
    byFlow.set(line.flow, [...(byFlow.get(line.flow) ?? []), line]);
  }
  return new Map(
    [...byFlow].map(([flow, flowLines]) => [
      flow,
      {
        left: mostCommon(flowLines.map((line) => Math.round(line.left))),
        right: Math.max(...flowLines.map((line) => line.right)),
      },
    ]),
  );
}

function mostCommon(values: readonly number[]): number {
  const counts = new Map<number, number>();
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? 0;
}

function mergesIntoHeading(previous: PdfLine, line: PdfLine): boolean {
  return (
    line.heading !== null &&
    previous.heading === line.heading &&
    previous.flow === line.flow &&
    line.top - previous.top < line.size * 1.5
  );
}

interface Transition {
  readonly previous: PdfLine;
  readonly line: PdfLine;
  readonly paragraphStart: PdfLine | undefined;
  readonly geometry: ReadonlyMap<string, FlowGeometry>;
}

function startsParagraph(transition: Transition): boolean {
  const { previous, line } = transition;
  if (line.cells !== null) {
    return previous.cells === null;
  }
  return structuralBreak(previous, line) || layoutBreak(transition);
}

/** Überschriften, Titel, Tabellen, Aufzählungspunkte und Einleitungen stehen immer in eigenen Absätzen. */
function structuralBreak(previous: PdfLine, line: PdfLine): boolean {
  return (
    line.heading !== null ||
    previous.heading !== null ||
    line.caption ||
    previous.caption ||
    previous.cells !== null ||
    plainText(line).startsWith(BULLET) ||
    runInLabel(line) !== null
  );
}

/**
 * Im Fließtext verraten Abstand, kurze Zeilen und Einzug den Absatzwechsel. Werteblöcke stehen im Flattersatz, dort
 * zählen kurze Zeilen nicht. Eingerückt sind dort Folgezeilen der Kopfangaben und Zauberlisten; ein neuer Absatz
 * ist ein Einzug nur nach einem Satzende.
 */
function layoutBreak(transition: Transition): boolean {
  const { previous, line, geometry } = transition;
  const gap = previous.flow === line.flow && line.top - previous.top > PARAGRAPH_GAP * previous.size;
  if (line.statBlock === 'fields') {
    return gap;
  }
  if (line.statBlock === 'text') {
    return gap || (isIndented(line, geometry) && PARAGRAPH_END.test(plainText(previous)));
  }
  return gap || endsShort(transition) || startsIndented(transition);
}

/** Kurze Zeile mit Satzzeichen beendet den Absatz – außer der Text geht klein weiter („(3W4)“ + „und …“). */
function endsShort({ previous, line, geometry }: Transition): boolean {
  const right = geometry.get(previous.flow)?.right ?? previous.right;
  return (
    PARAGRAPH_END.test(plainText(previous)) &&
    previous.right < right - SHORT_LINE_TOLERANCE &&
    !/^\p{Ll}/u.test(plainText(line))
  );
}

/** Erstzeilen-Einzug beginnt einen Absatz; hängender Einzug nach Aufzählungspunkt oder Einleitung setzt ihn fort. */
function startsIndented({ line, paragraphStart, geometry }: Transition): boolean {
  const indented = isIndented(line, geometry) || /^\s{2,}/.test(line.segments[0]?.text ?? '');
  return indented && !(paragraphStart !== undefined && opensHangingParagraph(paragraphStart, geometry));
}

function isIndented(line: PdfLine, geometry: ReadonlyMap<string, FlowGeometry>): boolean {
  return line.left - (geometry.get(line.flow)?.left ?? line.left) >= INDENT;
}

function opensHangingParagraph(start: PdfLine, geometry: ReadonlyMap<string, FlowGeometry>): boolean {
  const opener = plainText(start).startsWith(BULLET) || runInLabel(start) !== null;
  return opener && !isIndented(start, geometry);
}

function runInLabel(line: PdfLine): string | null {
  return line.heading === null && startsWithRunIn(line.segments) ? (line.segments[0]?.text.trim() ?? null) : null;
}

function plainText(line: PdfLine): string {
  return line.segments
    .map((segment) => segment.text)
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

function render(line: PdfLine): string {
  if (line.caption) {
    return `**${plainText(line)}**`;
  }
  if (line.heading !== null) {
    return `${'#'.repeat(line.heading)} ${plainText(line)}`;
  }
  const label = runInLabel(line);
  if (label === null) {
    return plainText(line);
  }
  const rest = plainText({ ...line, segments: line.segments.slice(1) });
  return rest === '' ? `**${label}**` : `**${label}** ${rest}`;
}
