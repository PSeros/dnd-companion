import { type ContentSource, contentId, type Edition, type Monster, type MonsterTrait, slugify } from '@dnd/domain';
import { runInTraits } from '../features/parsedFeature';
import { paragraphsOf } from '../structured/paragraphs';
import { introOf } from '../structured/runInFields';
import { type Heading, parseHeading, type StructuredDocument } from '../structured/structuredDocument';
import { joinWrappedLines, toMarkdown } from '../text/markdown';
import { parseMonsterAttack } from './monsterAttack';
import { parseStatBlockHeader } from './statBlockHeader';
import { startsWithSize } from './typeLine';

/** Ein Werteblock samt Hintergrund: die Zeilen nach dem Namen bis zum nächsten Eintrag */
export interface MonsterSection {
  readonly name: string;
  readonly lines: readonly string[];
}

type TraitSection = 'traits' | 'actions' | 'bonusActions' | 'reactions' | 'legendaryActions';

/** 2014 sind die Abschnitte fette Titel, 2024 Überschriften; Merkmale stehen 2014 ohne Titel vor den Aktionen. */
const SECTION_TITLES: Readonly<Record<string, TraitSection>> = {
  Merkmale: 'traits',
  Aktionen: 'actions',
  Bonusaktionen: 'bonusActions',
  Reaktionen: 'reactions',
  'Legendäre Aktionen': 'legendaryActions',
};

/** Der Extraktor trennt Hintergrundtext, der auf einen Werteblock folgt, mit dieser Linie ab. */
const STAT_BLOCK_END = '---';

/** Zauberlisten: 2014 „1. Grad (4 Plätze): …“, 2024 als fette Einleitung „Je 1-mal täglich: …“ */
const SPELL_LIST_LABEL =
  /^(Zaubertricks \(beliebig oft\)|\d\. Grad \(\d+ Pl[aä]tze?\)|Beliebig oft|(?:Je )?\d+-mal täglich)$/;
const SPELL_LIST_LINE =
  /^(Zaubertricks \(beliebig oft\)|\d\. Grad \(\d+ Pl[aä]tze?\)|Beliebig oft|(?:Je )?\d+-mal täglich):\s*(.*)$/;

/** Werteblöcke eines Abschnitts: Überschriften, auf die eine Typzeile mit Größe folgt */
export function monsterSections(document: StructuredDocument, section: Heading): MonsterSection[] {
  const end = document.sectionEnd(section);
  const headings = document.headings.filter((heading) => heading.line > section.line && heading.line < end);
  const starts = headings.filter((heading) => startsWithSize(firstLineAfter(document, heading)));
  return starts.map((start) => {
    const next = headings.find((heading) => heading.line > start.line && !(heading.title in SECTION_TITLES));
    return { name: start.title, lines: document.lines.slice(start.line + 1, next?.line ?? end) };
  });
}

/** Werteblöcke mit Kennung, Quelle und Regelversion */
export function monstersOf(sections: readonly MonsterSection[], source: ContentSource, edition: Edition): Monster[] {
  return sections.map((section) => {
    const slug = slugify(section.name);
    return { id: contentId(edition, slug), slug, source, edition, name: section.name, ...parseStatBlock(section) };
  });
}

/** Ein Werteblock in der Schreibweise des SRD; wirft, wenn eine Pflichtangabe fehlt. */
export function parseStatBlock(section: MonsterSection): Omit<Monster, 'id' | 'slug' | 'source' | 'edition' | 'name'> {
  const end = section.lines.indexOf(STAT_BLOCK_END);
  const statBlock = end === -1 ? section.lines : section.lines.slice(0, end);
  const headerEnd = statBlock.findIndex((line) => line.startsWith('**') || line.startsWith('#'));
  const header = parseStatBlockHeader(section.name, headerEnd === -1 ? statBlock : statBlock.slice(0, headerEnd));
  const sections = traitSections(headerEnd === -1 ? [] : statBlock.slice(headerEnd));
  return {
    ...header,
    traits: traitsOf(sections.traits),
    actions: traitsOf(sections.actions),
    bonusActions: traitsOf(sections.bonusActions),
    reactions: traitsOf(sections.reactions),
    legendaryActionsIntro: sections.legendaryActions.length === 0 ? null : legendaryIntro(sections.legendaryActions),
    legendaryActions: traitsOf(sections.legendaryActions),
    description: end === -1 ? '' : toMarkdown(joinedLowercaseBreaks(section.lines.slice(end + 1))),
  };
}

function traitSections(lines: readonly string[]): Record<TraitSection, string[]> {
  const sections: Record<TraitSection, string[]> = {
    traits: [],
    actions: [],
    bonusActions: [],
    reactions: [],
    legendaryActions: [],
  };
  let current: TraitSection = 'traits';
  for (const line of lines) {
    const title = sectionTitle(line);
    if (title !== null) {
      current = title;
    } else {
      sections[current].push(line);
    }
  }
  return sections;
}

function sectionTitle(line: string): TraitSection | null {
  const title = parseHeading(line)?.title ?? /^\*\*([^*]+)\*\*$/.exec(line)?.[1];
  return title === undefined ? null : (SECTION_TITLES[title] ?? null);
}

function legendaryIntro(lines: readonly string[]): string {
  return joinWrappedLines(introOf(lines).filter((line) => line.trim() !== ''));
}

/** Fett eingeleitete Zauberlisten gehören als Aufzählung zum Merkmal davor (meist „Zauberwirken“). */
function traitsOf(lines: readonly string[]): MonsterTrait[] {
  const traits: { name: string; lines: string[] }[] = [];
  for (const trait of runInTraits(lines)) {
    const previous = traits.at(-1);
    if (previous !== undefined && SPELL_LIST_LABEL.test(trait.name)) {
      previous.lines.push(`${trait.name}: ${trait.lines[0] ?? ''}`, ...trait.lines.slice(1));
    } else {
      traits.push({ name: trait.name, lines: [...trait.lines] });
    }
  }
  return traits.map(({ name, lines: traitLines }) => ({
    name,
    description: toMarkdown(withSpellLists(joinedLowercaseBreaks(traitLines))),
    attack: parseMonsterAttack(joinWrappedLines(paragraphsOf(traitLines)[0] ?? [])),
  }));
}

/** Zauberlisten als Aufzählung; Fußnoten („*Wirkt der Lich vor dem Kampf …“) als eigener Absatz */
function withSpellLists(lines: readonly string[]): string[] {
  return lines.flatMap((line) => {
    const listItem = SPELL_LIST_LINE.exec(line.trim());
    if (listItem !== null) {
      return [`• **${listItem[1]}:** ${listItem[2]}`];
    }
    return line.startsWith('*') && !line.startsWith('**') ? ['', line] : [line];
  });
}

/** Seiten- und Spaltenumbrüche trennen manchmal einen Satz; ein Absatz beginnt nie mit einem Kleinbuchstaben. */
function joinedLowercaseBreaks(lines: readonly string[]): string[] {
  return lines.filter((line, index) => line.trim() !== '' || !/^\p{Ll}/u.test(lines[index + 1] ?? ''));
}

function firstLineAfter(document: StructuredDocument, heading: Heading): string {
  return document.lines.slice(heading.line + 1).find((line) => line.trim() !== '') ?? '';
}
