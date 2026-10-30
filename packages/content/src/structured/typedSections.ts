import { joinWrappedLines } from '../text/markdown';
import { paragraphsOf } from './paragraphs';
import { type Heading, parseHeading, type StructuredDocument } from './structuredDocument';

export interface TypedSection {
  readonly name: string;
  /** Erster Absatz nach dem Namen, z. B. „Hervorrufungszauber 3. Grades“ oder „Ring, selten“ */
  readonly typeLine: string;
  /** Zeilen nach der Typzeile bis zum nächsten Eintrag */
  readonly lines: readonly string[];
}

/**
 * Einträge wie Zauber oder magische Gegenstände sind Überschriften, auf die eine Typzeile folgt. Andere
 * Überschriften im Abschnitt (etwa Wertekästen beschworener Kreaturen) gehören zum Text des Eintrags davor.
 */
export function typedSections(
  document: StructuredDocument,
  section: Heading,
  isTypeLine: (line: string) => boolean,
): TypedSection[] {
  const end = document.sectionEnd(section);
  const starts = document.headings
    .filter((heading) => heading.line > section.line && heading.line < end)
    .filter((heading) => isTypeLine(firstParagraph(document.body(heading, end))));
  return starts.map((heading, index) => {
    const body = document.body(heading, starts[index + 1]?.line ?? end);
    const typeLineEnd = body.findIndex(
      (line, lineIndex) => lineIndex > 0 && line.trim() === '' && body[lineIndex - 1]?.trim() !== '',
    );
    return {
      name: heading.title,
      typeLine: firstParagraph(body),
      lines: body.slice(typeLineEnd === -1 ? body.length : typeLineEnd),
    };
  });
}

function firstParagraph(lines: readonly string[]): string {
  const [first = []] = paragraphsOf(lines);
  return parseHeading(first[0] ?? '') === null ? joinWrappedLines(first.map((line) => line.trim())) : '';
}
