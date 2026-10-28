/** Überschrift im strukturierten SRD-Text (`## Titel`); `line` ist der Zeilenindex. */
export interface Heading {
  readonly level: number;
  readonly title: string;
  readonly line: number;
}

const HEADING = /^(#{1,6}) (.*)$/;

export function parseHeading(line: string): Omit<Heading, 'line'> | null {
  const match = HEADING.exec(line);
  return match === null ? null : { level: match[1]?.length ?? 0, title: (match[2] ?? '').trim() };
}

export class SectionNotFoundError extends Error {
  constructor(title: string) {
    super(`Abschnitt „${title}“ nicht im SRD-Text gefunden – hat sich die Quelle geändert?`);
    this.name = 'SectionNotFoundError';
  }
}

/** Der strukturierte Text eines SRD (siehe `extractPdfText`) mit Zugriff auf seine Gliederung. */
export class StructuredDocument {
  readonly lines: readonly string[];
  readonly headings: readonly Heading[];

  constructor(text: string) {
    this.lines = text.split('\n');
    this.headings = this.lines.flatMap((line, index) => {
      const heading = parseHeading(line);
      return heading === null || heading.title === '' ? [] : [{ ...heading, line: index }];
    });
  }

  /** Erste Überschrift mit genau diesem Titel, optional innerhalb eines Abschnitts oder auf einer Ebene */
  heading(title: string, scope: { within?: Heading; level?: number } = {}): Heading {
    const { within, level } = scope;
    const end = within === undefined ? this.lines.length : this.sectionEnd(within);
    const found = this.headings.find(
      (heading) =>
        heading.title === title &&
        (level === undefined || heading.level === level) &&
        heading.line >= (within?.line ?? 0) &&
        heading.line < end,
    );
    if (found === undefined) {
      throw new SectionNotFoundError(title);
    }
    return found;
  }

  /** Ein Abschnitt endet vor der nächsten Überschrift gleicher oder höherer Ebene. */
  sectionEnd(heading: Heading): number {
    return (
      this.headings.find((next) => next.line > heading.line && next.level <= heading.level)?.line ?? this.lines.length
    );
  }

  /** Überschriften einer Ebene innerhalb eines Abschnitts */
  headingsWithin(section: Heading, level: number): Heading[] {
    const end = this.sectionEnd(section);
    return this.headings.filter(
      (heading) => heading.line > section.line && heading.line < end && heading.level === level,
    );
  }

  /** Zeilen nach der Überschrift bis `end` (Standard: Abschnittsende) */
  body(heading: Heading, end = this.sectionEnd(heading)): readonly string[] {
    return this.lines.slice(heading.line + 1, end);
  }
}
