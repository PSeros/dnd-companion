/**
 * `> [!sl]`-Blöcke sieht nur die Spielleitung. Im Zweifel wird mehr ausgeblendet als dargestellt:
 * Der Filter arbeitet zeilenweise und kennt bewusst keine Codeblöcke. Sonst könnte ein vergessener Codezaun eines
 * Mitspielers, der den Block gar nicht sieht, das Geheimnis als Code sichtbar machen.
 */
const SECRET_BLOCK_START = /^[\s>]*(?:(?:[-*+]|\d+[.)])\s+[\s>]*)*>\s*\[!\s*sl\s*\]\s?/i;

interface Segment {
  readonly secret: boolean;
  readonly lines: readonly string[];
}

export function hasSecretBlocks(markdown: string): boolean {
  return linesOf(markdown).some((line) => SECRET_BLOCK_START.test(line));
}

/** Zeilen der Geheimblöcke, damit der Editor sie mit derselben Erkennung darstellt, mit der der Server filtert. */
export function secretBlockLines(markdown: string): readonly { readonly first: number; readonly last: number }[] {
  const ranges: { first: number; last: number }[] = [];
  let line = 0;
  for (const segment of segmentsOf(markdown)) {
    if (segment.secret) {
      ranges.push({ first: line, last: line + segment.lines.length - 1 });
    }
    line += segment.lines.length;
  }
  return ranges;
}

/** Länge der Kennzeichnung `> [!sl] ` am Zeilenanfang; 0, wenn die Zeile keinen Block beginnt. */
export function secretBlockMarkerLength(line: string): number {
  return SECRET_BLOCK_START.exec(line)?.[0].length ?? 0;
}

export function withoutSecretBlocks(markdown: string): string {
  return visibleLines(segmentsOf(markdown)).join('\n');
}

/**
 * Mitspieler bearbeiten den Text ohne Geheimblöcke. Beim Speichern kommt jeder Block hinter den Absatz zurück, dem er
 * folgte; gibt es den nicht mehr, hinter den nächstfrüheren und zuletzt ans Ende.
 */
export function restoreSecretBlocks(input: { readonly stored: string; readonly edited: string }): string {
  const placement: Placement = {
    lines: input.edited === '' ? [] : [...linesOf(input.edited)],
    anchor: null,
    cursor: 0,
    precedingAtAnchor: 0,
  };
  const preceding: string[] = [];
  for (const segment of segmentsOf(input.stored)) {
    if (segment.secret) {
      placeSecretBlock(placement, { block: segment.lines, preceding });
    } else {
      preceding.push(...segment.lines.filter((line) => !isBlank(line)));
    }
  }
  return placement.lines.join('\n');
}

interface Placement {
  readonly lines: string[];
  anchor: number | null;
  cursor: number;
  precedingAtAnchor: number;
}

function segmentsOf(markdown: string): readonly Segment[] {
  const segments: { secret: boolean; lines: string[] }[] = [];
  for (const line of linesOf(markdown)) {
    const current = segments.at(-1);
    const startsSecret = SECRET_BLOCK_START.test(line);
    const staysSecret = current?.secret === true && !isBlank(line);
    const secret = startsSecret || staysSecret;
    if (current?.secret === secret) {
      current.lines.push(line);
    } else {
      segments.push({ secret, lines: [line] });
    }
  }
  return segments;
}

function visibleLines(segments: readonly Segment[]): readonly string[] {
  const lines: string[] = [];
  for (const [index, segment] of segments.entries()) {
    if (!segment.secret) {
      lines.push(...withoutSeamBlank(segment.lines, { afterSecret: segments[index - 1]?.secret === true, lines }));
    }
  }
  return dropEdgeBlank(lines, segments);
}

/** Der Block hinterlässt keine doppelte Leerzeile: Die Leerzeile dahinter entfällt, wenn davor schon eine steht. */
function withoutSeamBlank(
  segmentLines: readonly string[],
  context: { readonly afterSecret: boolean; readonly lines: readonly string[] },
): readonly string[] {
  const seam = context.afterSecret && segmentLines[0] !== undefined && isBlank(segmentLines[0]);
  const blankBefore = context.lines.length === 0 || isBlank(context.lines.at(-1) ?? '');
  return seam && blankBefore ? segmentLines.slice(1) : segmentLines;
}

function dropEdgeBlank(lines: readonly string[], segments: readonly Segment[]): readonly string[] {
  return segments.at(-1)?.secret === true && isBlank(lines.at(-1) ?? 'x') ? lines.slice(0, -1) : lines;
}

function placeSecretBlock(
  placement: Placement,
  source: { readonly block: readonly string[]; readonly preceding: readonly string[] },
): void {
  placement.anchor = findAnchor(placement, source.preceding);
  placement.precedingAtAnchor = source.preceding.length;
  const at = insertionIndex(placement, source.preceding.length > 0);
  const padded = withBlankPadding(source.block, { before: placement.lines[at - 1], after: placement.lines[at] });
  placement.lines.splice(at, 0, ...padded);
  placement.cursor = at + padded.length - (isBlank(padded.at(-1) ?? 'x') ? 1 : 0);
}

/** Folgt ein Block direkt auf den vorigen, teilen sie sich den Absatz; sonst geht die Suche dahinter weiter. */
function findAnchor(placement: Placement, preceding: readonly string[]): number | null {
  if (placement.anchor !== null && preceding.length === placement.precedingAtAnchor) {
    return placement.anchor;
  }
  const from = placement.anchor === null ? 0 : placement.anchor + 1;
  for (const candidate of [...preceding].reverse()) {
    const index = placement.lines.indexOf(candidate, from);
    if (index >= 0) {
      return index;
    }
  }
  return placement.anchor;
}

function insertionIndex(placement: Placement, hadPreceding: boolean): number {
  if (placement.anchor !== null) {
    return Math.max(paragraphEnd(placement.lines, placement.anchor), placement.cursor);
  }
  return hadPreceding ? placement.lines.length : placement.cursor;
}

function paragraphEnd(lines: readonly string[], from: number): number {
  const blank = lines.findIndex((line, index) => index > from && isBlank(line));
  return blank < 0 ? lines.length : blank;
}

function withBlankPadding(
  block: readonly string[],
  neighbours: { readonly before: string | undefined; readonly after: string | undefined },
): readonly string[] {
  return [
    ...(neighbours.before !== undefined && !isBlank(neighbours.before) ? [''] : []),
    ...block,
    ...(neighbours.after !== undefined && !isBlank(neighbours.after) ? [''] : []),
  ];
}

function linesOf(markdown: string): readonly string[] {
  return markdown.split(/\r?\n/);
}

function isBlank(line: string): boolean {
  return line.trim() === '';
}
