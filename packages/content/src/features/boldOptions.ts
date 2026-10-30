/** Eine Option, die im Text als fett gesetzte Zeile mit Absatz darunter steht („**Verteidigung**“) */
export interface BoldOption {
  readonly name: string;
  readonly description: string;
}

const BOLD_LINE = /^\*\*([^*]+)\*\*$/;

/** Teilt einen Markdown-Text in die Einleitung und die fett überschriebenen Optionen darunter. */
export function boldOptionsOf(description: string): { readonly intro: string; readonly options: BoldOption[] } {
  const lines = description.split('\n');
  const starts = lines.flatMap((line, index) => (BOLD_LINE.test(line.trim()) ? [index] : []));
  const intro = lines
    .slice(0, starts[0] ?? lines.length)
    .join('\n')
    .trim();
  const options = starts.map((start, position) => ({
    name: BOLD_LINE.exec(lines[start]?.trim() ?? '')?.[1] ?? '',
    description: lines
      .slice(start + 1, starts[position + 1] ?? lines.length)
      .join('\n')
      .trim(),
  }));
  return { intro, options };
}
