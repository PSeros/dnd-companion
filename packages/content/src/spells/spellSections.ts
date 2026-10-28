import { type Heading, parseHeading, type StructuredDocument } from '../structured/structuredDocument';
import { paragraphsOf } from '../structured/paragraphs';
import { joinWrappedLines } from '../text/markdown';

export interface SpellSection {
  readonly name: string;
  /** Erster Absatz nach dem Namen, z. B. „Hervorrufungszauber 3. Grades“ */
  readonly schoolLine: string;
  /** Zeilen nach der Schulzeile bis zum nächsten Zauber */
  readonly lines: readonly string[];
}

/**
 * Zauber sind Überschriften, auf die eine Schulzeile folgt. Andere Überschriften im Abschnitt (etwa Wertekästen
 * beschworener Kreaturen) gehören zum Text des Zaubers davor.
 */
export function spellSections(
  document: StructuredDocument,
  section: Heading,
  isSchoolLine: (line: string) => boolean,
): SpellSection[] {
  const end = document.sectionEnd(section);
  const starts = document.headings
    .filter((heading) => heading.line > section.line && heading.line < end)
    .filter((heading) => isSchoolLine(firstParagraph(document.body(heading, end))));
  return starts.map((heading, index) => {
    const body = document.body(heading, starts[index + 1]?.line ?? end);
    const schoolLineEnd = body.findIndex(
      (line, lineIndex) => lineIndex > 0 && line.trim() === '' && body[lineIndex - 1]?.trim() !== '',
    );
    return {
      name: heading.title,
      schoolLine: firstParagraph(body),
      lines: body.slice(schoolLineEnd === -1 ? body.length : schoolLineEnd),
    };
  });
}

function firstParagraph(lines: readonly string[]): string {
  const [first = []] = paragraphsOf(lines);
  return parseHeading(first[0] ?? '') === null ? joinWrappedLines(first.map((line) => line.trim())) : '';
}
