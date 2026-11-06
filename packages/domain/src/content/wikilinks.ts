/** `[[Ziel]]`, `[[Ziel|Anzeige]]`, `[[Ziel#Abschnitt|Anzeige]]` wie in Obsidian */
export interface Wikilink {
  readonly target: string;
  readonly section: string | null;
  readonly label: string | null;
}

export type WikilinkPart = string | Wikilink;

export interface WikilinkRange {
  readonly from: number;
  readonly to: number;
  readonly link: Wikilink;
}

const WIKILINK = /(?<!!)\[\[([^[\]\n]+)\]\]/g;
const FENCED_CODE = /^ {0,3}(```|~~~)[^\n]*\n[\s\S]*?(?:^ {0,3}\1[^\n]*$|(?![\s\S]))/gm;
const INLINE_CODE = /`[^`\n]*`/g;

export function splitWikilinks(text: string): readonly WikilinkPart[] {
  const parts: WikilinkPart[] = [];
  let textStart = 0;
  for (const { from, to, link } of wikilinkRanges(text)) {
    pushText(parts, text.slice(textStart, from));
    parts.push(link);
    textStart = to;
  }
  pushText(parts, text.slice(textStart));
  return parts;
}

/** Wo im Text die Links stehen; der Editor legt darüber seine Darstellung. */
export function wikilinkRanges(text: string): readonly WikilinkRange[] {
  return [...text.matchAll(WIKILINK)].flatMap((match) => {
    const link = parseWikilink(match[1] ?? '');
    return link === null ? [] : [{ from: match.index, to: match.index + match[0].length, link }];
  });
}

/** So erscheint der Link im Text. */
export function wikilinkLabel(link: Wikilink): string {
  return link.label ?? (link.section === null ? link.target : `${link.target} › ${link.section}`);
}

/** Jedes Ziel einmal, in der Schreibweise der ersten Erwähnung; Code zählt nicht als Erwähnung. */
export function wikilinkTargets(markdown: string): readonly string[] {
  const targets = new Map<string, string>();
  for (const part of splitWikilinks(withoutCode(markdown))) {
    if (typeof part !== 'string' && !targets.has(wikilinkKey(part.target))) {
      targets.set(wikilinkKey(part.target), part.target);
    }
  }
  return [...targets.values()];
}

/** Links vergleichen ohne Groß- und Kleinschreibung, wie in Obsidian. */
export function wikilinkKey(title: string): string {
  return title.trim().toLocaleLowerCase('de');
}

export function renameWikilinks(markdown: string, rename: { readonly from: string; readonly to: string }): string {
  const from = wikilinkKey(rename.from);
  return markdown.replaceAll(WIKILINK, (whole, inner: string) => {
    const link = parseWikilink(inner);
    return link !== null && wikilinkKey(link.target) === from ? formatWikilink({ ...link, target: rename.to }) : whole;
  });
}

/** Reiner Text für Vorschauen: ohne Überschriften, Formatierung und Linkklammern. */
export function plainExcerpt(markdown: string, maxLength: number): string {
  const text = markdown
    .replaceAll(FENCED_CODE, '')
    .split(/\r?\n/)
    .filter((line) => !/^\s*#{1,6}\s/.test(line))
    .join(' ')
    .replaceAll(WIKILINK, (_whole, inner: string) => {
      const link = parseWikilink(inner);
      return link === null ? '' : wikilinkLabel(link);
    })
    .replaceAll(/[*_`>~]/g, '')
    .replaceAll(/\s+/g, ' ')
    .trim();
  return text.length <= maxLength ? text : `${text.slice(0, maxLength).trimEnd()} …`;
}

function parseWikilink(inner: string): Wikilink | null {
  const [address = '', ...labelParts] = inner.replaceAll('\\|', '|').split('|');
  const [target = '', ...sectionParts] = address.split('#');
  if (target.trim() === '') {
    return null;
  }
  return {
    target: target.trim(),
    section: textOrNull(sectionParts.join('#')),
    label: textOrNull(labelParts.join('|')),
  };
}

function formatWikilink(link: Wikilink): string {
  const section = link.section === null ? '' : `#${link.section}`;
  const label = link.label === null ? '' : `|${link.label}`;
  return `[[${link.target}${section}${label}]]`;
}

function textOrNull(text: string): string | null {
  const trimmed = text.trim();
  return trimmed === '' ? null : trimmed;
}

function pushText(parts: WikilinkPart[], text: string): void {
  if (text !== '') {
    parts.push(text);
  }
}

function withoutCode(markdown: string): string {
  return markdown.replaceAll(FENCED_CODE, '').replaceAll(INLINE_CODE, '');
}
