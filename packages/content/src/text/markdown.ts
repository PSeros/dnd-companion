const BULLET = '•';
const KEEP_HYPHEN_BEFORE = /^(und|oder|bzw\.|sowie)\b/;

/** Setzt umbrochene PDF-Zeilen zu einem Fließtext zusammen. */
export function joinWrappedLines(lines: readonly string[]): string {
  return lines.reduce((text, line) => (text === '' ? line : joinLine(text, line)), '');
}

/**
 * Wandelt strukturierte SRD-Zeilen in Markdown: Leerzeile = Absatzende, • = Aufzählungspunkt,
 * `| … |` = Tabellenzeile (bleibt unverändert), `#`-Zwischenüberschriften werden fett.
 */
export function toMarkdown(lines: readonly string[]): string {
  const blocks = splitAtBlankLines(lines).map(toBlocks).flat();
  return mergeAdjacentLists(blocks).join('\n\n');
}

const TABLE_ROW = /^\|/;
const INLINE_HEADING = /^#{1,6} (.+)$/;

function joinLine(text: string, line: string): string {
  if (!text.endsWith('-') || KEEP_HYPHEN_BEFORE.test(line)) {
    return `${text} ${line}`;
  }
  const isSyllableBreak = /\p{Ll}-$/u.test(text) && /^\p{Ll}/u.test(line);
  return isSyllableBreak ? text.slice(0, -1) + line : text + line;
}

function splitAtBlankLines(lines: readonly string[]): string[][] {
  const groups: string[][] = [[]];
  for (const line of lines) {
    if (line.trim() === '') {
      groups.push([]);
    } else {
      groups.at(-1)?.push(line.trim());
    }
  }
  return groups.filter((group) => group.length > 0);
}

/** Ein Absatz kann mit Fließtext beginnen und in Aufzählungspunkte übergehen. */
function toBlocks(group: readonly string[]): string[] {
  if (group.every((line) => TABLE_ROW.test(line))) {
    return [group.join('\n')];
  }
  const heading = INLINE_HEADING.exec(group[0] ?? '');
  if (heading !== null) {
    return [`**${heading[1]}**`, ...(group.length > 1 ? toBlocks(group.slice(1)) : [])];
  }
  const items: string[][] = [];
  for (const line of group) {
    if (line.startsWith(BULLET) || items.length === 0) {
      items.push([line]);
    } else {
      items.at(-1)?.push(line);
    }
  }
  return items.map((item) => {
    const text = joinWrappedLines(item);
    return text.startsWith(BULLET) ? `- ${text.slice(1).trim()}` : text;
  });
}

function mergeAdjacentLists(blocks: readonly string[]): string[] {
  const merged: string[] = [];
  for (const block of blocks) {
    const previous = merged.at(-1);
    if (previous !== undefined && block.startsWith('- ') && previous.startsWith('- ')) {
      merged[merged.length - 1] = `${previous}\n${block}`;
    } else {
      merged.push(block);
    }
  }
  return merged;
}
