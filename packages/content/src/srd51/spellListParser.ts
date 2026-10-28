import type { SpellcastingClass } from '@dnd/domain';
import { plainLine } from '../structured/paragraphs';

const CLASS_HEADINGS: Readonly<Record<string, SpellcastingClass>> = {
  'Zauber des Barden': 'bard',
  'Zauber des Druiden': 'druid',
  'Zauber des Hexenmeisters': 'warlock',
  'Zauber des Klerikers': 'cleric',
  'Zauber des Magiers': 'wizard',
  'Zauber des Paladins': 'paladin',
  'Zauber des Waldläufers': 'ranger',
  'Zauber des Zauberers': 'sorcerer',
};

const GRADE_HEADING = /^(Zaubertricks \(0\. Grad\)|\d\. Grad)$/;

/** Liest den Abschnitt „Zauberlisten“: Zaubername → Klassen, die ihn lernen können. */
export function parseSpellLists(lines: readonly string[]): ReadonlyMap<string, readonly SpellcastingClass[]> {
  const classesBySpell = new Map<string, SpellcastingClass[]>();
  let currentClass: SpellcastingClass | undefined;
  for (const line of lines.map(plainLine)) {
    if (line === '' || GRADE_HEADING.test(line)) {
      continue;
    }
    const heading = CLASS_HEADINGS[line];
    if (heading !== undefined) {
      currentClass = heading;
    } else if (currentClass !== undefined) {
      classesBySpell.set(line, [...(classesBySpell.get(line) ?? []), currentClass]);
    }
  }
  return classesBySpell;
}
