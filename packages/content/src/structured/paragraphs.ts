/** Durch Leerzeilen getrennte Zeilengruppen */
export function paragraphsOf(lines: readonly string[]): string[][] {
  const paragraphs: string[][] = [[]];
  for (const line of lines) {
    if (line.trim() === '') {
      paragraphs.push([]);
    } else {
      paragraphs.at(-1)?.push(line);
    }
  }
  return paragraphs.filter((paragraph) => paragraph.length > 0);
}

export interface RunIn {
  /** Fett gesetzte Einleitung ohne abschließenden Doppelpunkt/Punkt */
  readonly label: string;
  readonly rest: string;
}

const RUN_IN = /^\*\*(.+?)[:.]\*\*\s*(.*)$/;

/** „**Dunkelsicht:** Du kannst …“ → { label: 'Dunkelsicht', rest: 'Du kannst …' } */
export function runInOf(line: string): RunIn | null {
  const match = RUN_IN.exec(line);
  return match === null ? null : { label: (match[1] ?? '').trim(), rest: (match[2] ?? '').trim() };
}

/** Text ohne Überschriften- und Fettmarkierung */
export function plainLine(line: string): string {
  return line
    .replace(/^#{1,6} /, '')
    .replaceAll('**', '')
    .trim();
}
