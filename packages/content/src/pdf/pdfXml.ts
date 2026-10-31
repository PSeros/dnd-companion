/** Rohdaten aus `pdftohtml -xml`: Textstücke mit Position und Schrift. */
export interface FontSpec {
  readonly size: number;
  readonly family: string;
  readonly color: string;
}

export interface TextRun {
  readonly top: number;
  readonly left: number;
  readonly width: number;
  readonly height: number;
  readonly font: FontSpec;
  /** Inhalt mit `<b>`/`<i>`-Auszeichnung */
  readonly html: string;
}

export interface PdfPage {
  readonly number: number;
  readonly width: number;
  readonly height: number;
  readonly runs: readonly TextRun[];
}

const FONTSPEC = /<fontspec id="(\d+)" size="([\d.]+)" family="([^"]*)" color="([^"]+)"\/>/g;
const PAGE = /<page number="(\d+)"[^>]*height="([\d.]+)" width="([\d.]+)">([\s\S]*?)<\/page>/g;
const TEXT =
  /<text top="(-?[\d.]+)" left="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)" font="(\d+)">([\s\S]*?)<\/text>/g;

/** Schriften gelten dokumentweit: pdftohtml definiert jede nur auf der Seite, auf der sie zuerst vorkommt. */
export function parsePdfXml(xml: string): PdfPage[] {
  const fonts = new Map<string, FontSpec>();
  for (const [, id, size, family, color] of xml.matchAll(FONTSPEC)) {
    fonts.set(id ?? '', { size: Number(size), family: family ?? '', color: color ?? '' });
  }
  return [...xml.matchAll(PAGE)].map(([, number, height, width, body]) => ({
    number: Number(number),
    width: Number(width),
    height: Number(height),
    runs: [...(body ?? '').matchAll(TEXT)].map(([, top, left, runWidth, runHeight, font, html]) => ({
      top: Number(top),
      left: Number(left),
      width: Number(runWidth),
      height: Number(runHeight),
      font: fonts.get(font ?? '') ?? { size: 0, family: '', color: '' },
      html: html ?? '',
    })),
  }));
}

export interface Segment {
  readonly text: string;
  readonly bold: boolean;
}

/** Zerlegt ein Textstück in fette und normale Abschnitte und löst HTML-Entitäten auf. */
export function segmentsOf(html: string): Segment[] {
  return [...html.matchAll(/<b>([\s\S]*?)<\/b>|([^<]+)|<[^>]+>/g)]
    .map(([, bold, plain]) => ({ text: decode(bold ?? plain ?? ''), bold: bold !== undefined }))
    .filter((segment) => segment.text !== '');
}

function decode(value: string): string {
  return value
    .replace(/<[^>]+>/g, '')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&#160;', ' ')
    .replace(/[‑­]/g, '-');
}
