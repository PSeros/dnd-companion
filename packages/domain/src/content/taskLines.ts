import { plainExcerpt } from './wikilinks';

/** Eine Aufgabe, wie Markdown sie kennt: `- [ ] Text`, auch eingerückt, nummeriert oder im Zitat. */
const TASK_LINE = /^([ \t>]*(?:[-*+]|\d{1,9}[.)])[ \t]+\[)([ xX])(\])/;
const LABEL_LENGTH = 120;

export interface TaskChange {
  /** Zeile im Text, von 1 an gezählt, wie im Markdown-Baum */
  readonly line: number;
  /** Die Zeile, wie sie der Benutzer gesehen hat; so fällt auf, wenn sich der Text inzwischen verschoben hat. */
  readonly text: string;
  readonly checked: boolean;
}

/** Setzt ein Häkchen; null, wenn an der Stelle nicht mehr die gesehene Aufgabe steht. */
export function withTaskChecked(markdown: string, change: TaskChange): string | null {
  const lines = markdown.split('\n');
  const line = lines[change.line - 1];
  if (line === undefined || !TASK_LINE.test(line) || unchecked(line) !== unchecked(change.text)) {
    return null;
  }
  lines[change.line - 1] = line.replace(TASK_LINE, `$1${change.checked ? 'x' : ' '}$3`);
  return lines.join('\n');
}

/** Der Text einer Aufgabenzeile ohne Häkchen, als Beschriftung fürs Kästchen */
export function taskLabel(line: string): string {
  return plainExcerpt(line.replace(TASK_LINE, ''), LABEL_LENGTH);
}

function unchecked(line: string): string {
  return line.replace(TASK_LINE, '$1 $3');
}
