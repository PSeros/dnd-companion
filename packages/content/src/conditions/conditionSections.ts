import type { ConditionKey } from '@dnd/domain';
import { toMarkdown } from '../text/markdown';

/** Deutsche Zustandsnamen – in beiden SRDs gleich */
export const CONDITION_NAMES: Readonly<Record<string, ConditionKey>> = {
  Betäubt: 'stunned',
  Bewusstlos: 'unconscious',
  Bezaubert: 'charmed',
  Blind: 'blinded',
  Erschöpfung: 'exhaustion',
  Festgesetzt: 'restrained',
  Gelähmt: 'paralyzed',
  Gepackt: 'grappled',
  Kampfunfähig: 'incapacitated',
  Liegend: 'prone',
  Taub: 'deafened',
  Unsichtbar: 'invisible',
  Verängstigt: 'frightened',
  Vergiftet: 'poisoned',
  Versteinert: 'petrified',
};

export interface ParsedCondition {
  readonly key: ConditionKey;
  readonly name: string;
  readonly description: string;
}

/**
 * Liest Zustände aus einem Abschnitt. `nameOf` erkennt die Zeile, mit der ein Zustand beginnt, und liefert
 * seinen Namen; jeder Zustand endet vor dem nächsten oder bei `isEnd`.
 */
export function parseConditionSections(
  lines: readonly string[],
  nameOf: (line: string) => string | null,
  isEnd: (line: string) => boolean = () => false,
): ParsedCondition[] {
  const starts = lines.flatMap((line, index) => {
    const name = nameOf(line);
    return name !== null && CONDITION_NAMES[name] !== undefined ? [{ index, name }] : [];
  });
  return starts.map(({ index, name }, i) => {
    const end = lines.findIndex(
      (line, lineIndex) => lineIndex > index && (lineIndex === starts[i + 1]?.index || isEnd(line)),
    );
    return {
      key: CONDITION_NAMES[name] as ConditionKey,
      name,
      description: toMarkdown(lines.slice(index + 1, end === -1 ? lines.length : end)),
    };
  });
}
