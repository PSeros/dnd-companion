import { parseSpellComponents, type SpellComponents } from '@dnd/domain';
import { paragraphsOf, runInOf } from '../structured/paragraphs';
import { joinWrappedLines, toMarkdown } from '../text/markdown';

const FIELD_LABELS = ['Zeitaufwand', 'Reichweite', 'Komponenten', 'Wirkungsdauer'] as const;
type FieldLabel = (typeof FIELD_LABELS)[number];

export class SpellParseError extends Error {
  constructor(spellName: string, problem: string) {
    super(`Zauber „${spellName}“: ${problem}`);
    this.name = 'SpellParseError';
  }
}

/** Kopffelder und Text eines Zaubers, wie sie in beiden SRDs gleich aufgebaut sind */
export interface SpellText {
  readonly castingTime: string;
  readonly range: string;
  readonly components: SpellComponents;
  readonly duration: string;
  readonly description: string;
  readonly higherLevels: string | null;
}

export interface SpellTextInput {
  readonly name: string;
  /** Zeilen nach der Schulzeile */
  readonly lines: readonly string[];
  /** Einleitungen, ab denen die Verstärkung beginnt („Auf höheren Graden“) */
  readonly higherLevelLabels: readonly string[];
}

export function parseSpellText({ name, lines, higherLevelLabels }: SpellTextInput): SpellText {
  const { fields, rest } = splitHeader(lines);
  const field = (label: FieldLabel) => {
    const value = fields.get(label);
    if (value === undefined) {
      throw new SpellParseError(name, `Feld „${label}“ fehlt`);
    }
    return value;
  };
  return {
    castingTime: field('Zeitaufwand'),
    range: field('Reichweite'),
    components: parseSpellComponents(field('Komponenten')),
    duration: field('Wirkungsdauer'),
    ...splitHigherLevels(rest, higherLevelLabels),
  };
}

/**
 * Die Kopffelder stehen je in einem Absatz. Ein Absatz ohne Feldnamen vor dem letzten Feld setzt das vorige Feld
 * fort (umbrochene Komponenten); Fortsetzungen der Wirkungsdauer beginnen klein, danach folgt der Text.
 */
function splitHeader(lines: readonly string[]): { fields: Map<FieldLabel, string>; rest: string[] } {
  const fields = new Map<FieldLabel, string>();
  const paragraphs = paragraphsOf(lines);
  let last: FieldLabel | undefined;
  for (const [index, paragraph] of paragraphs.entries()) {
    const field = headerField(paragraph);
    if (field === null && last !== undefined && fields.size < FIELD_LABELS.length) {
      fields.set(last, joinWrappedLines([fields.get(last) ?? '', ...paragraph]));
    } else if (field === null) {
      return { fields, rest: paragraphs.slice(index).flatMap(withBlank) };
    } else {
      last = field.label;
      fields.set(field.label, field.value);
      if (field.descriptionStart.length > 0) {
        return { fields, rest: [...field.descriptionStart, '', ...paragraphs.slice(index + 1).flatMap(withBlank)] };
      }
    }
  }
  return { fields, rest: [] };
}

/** Ein Absatz „**Feld:** Wert …“; bei der Wirkungsdauer kann direkt danach die Beschreibung beginnen. */
function headerField([first = '', ...continuation]: readonly string[]) {
  const runIn = runInOf(first);
  const label = FIELD_LABELS.find((candidate) => candidate === runIn?.label);
  if (runIn === null || label === undefined) {
    return null;
  }
  const own = label === 'Wirkungsdauer' ? takeWhileLowercase(continuation) : continuation;
  return {
    label,
    value: joinWrappedLines([runIn.rest, ...own]).trim(),
    descriptionStart: continuation.slice(own.length),
  };
}

function takeWhileLowercase(lines: readonly string[]): string[] {
  const end = lines.findIndex((line) => !/^\p{Ll}/u.test(line));
  return end === -1 ? [...lines] : lines.slice(0, end);
}

function withBlank(paragraph: readonly string[]): string[] {
  return [...paragraph, ''];
}

function splitHigherLevels(lines: readonly string[], labels: readonly string[]) {
  const start = lines.findIndex((line) => labels.includes(runInOf(line)?.label ?? ''));
  if (start === -1) {
    return { description: toMarkdown(lines), higherLevels: null };
  }
  const [first = '', ...rest] = lines.slice(start);
  return {
    description: toMarkdown(lines.slice(0, start)),
    higherLevels: toMarkdown([runInOf(first)?.rest ?? '', ...rest]),
  };
}
