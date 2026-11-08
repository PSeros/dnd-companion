import {
  type Background,
  type ClassDescription,
  type ConditionRule,
  contentId,
  type Feature,
  type Item,
  type Monster,
  NO_ENTRY_MECHANICS,
  type Species,
  type Spell,
  slugify,
} from '@dnd/domain';
import { parseConditionSections } from '../conditions/conditionSections';
import { toFeatures } from '../features/parsedFeature';
import { parseSchoolLine } from '../spells/schoolLine';
import { parseSpellText } from '../spells/spellText';
import { withCuratedRanges, withCuratedTables } from '../structured/curatedTables';
import { parseHeading, StructuredDocument } from '../structured/structuredDocument';
import { typedSections } from '../structured/typedSections';
import { SRD51_CURATED_RANGES, SRD51_CURATED_TABLES } from './curatedTables';
import { parseSrd51Backgrounds } from './srd51Backgrounds';
import { parseSrd51Classes } from './srd51Classes';
import { parseSrd51Features } from './srd51Features';
import { parseSrd51Items } from './srd51Items';
import { parseSrd51Monsters } from './srd51Monsters';
import { parseSrd51Species } from './srd51Species';
import { parseSpellLists } from './spellListParser';
import { SRD51_SPELL_MECHANICS } from './spellMechanics';

export interface Srd51Compendium {
  readonly spells: readonly Spell[];
  readonly conditions: readonly ConditionRule[];
  readonly features: readonly Feature[];
  readonly classes: readonly ClassDescription[];
  readonly species: readonly Species[];
  readonly backgrounds: readonly Background[];
  readonly items: readonly Item[];
  readonly monsters: readonly Monster[];
  /** Namen aus den Zauberlisten ohne passende Beschreibung – sollte leer sein. */
  readonly unmatchedSpellListNames: readonly string[];
}

const SOURCE = 'srd51';

/** Baut das Kompendium aus dem strukturierten Text des offiziellen deutschen SRD 5.1 (siehe `extractPdfText`). */
export function buildSrd51Compendium(sourceText: string): Srd51Compendium {
  const document = new StructuredDocument(sourceText);
  const classesBySpell = parseSpellLists(document.body(document.heading('Zauberlisten')));
  const spells = parseSpells(document).map((spell) => ({ ...spell, classes: classesBySpell.get(spell.name) ?? [] }));
  const spellNames = new Set(spells.map((spell) => spell.name));
  const features = toFeatures(parseSrd51Features(document), SOURCE, '2014');
  return {
    spells,
    conditions: parseConditions(document),
    features,
    classes: parseSrd51Classes(document, features),
    species: parseSrd51Species(document),
    backgrounds: parseSrd51Backgrounds(document),
    items: parseSrd51Items(document),
    monsters: parseSrd51Monsters(document),
    unmatchedSpellListNames: [...classesBySpell.keys()].filter((name) => !spellNames.has(name)),
  };
}

function parseSpells(document: StructuredDocument): Spell[] {
  const section = document.heading('Beschreibungen der Zauber');
  return typedSections(document, section, (line) => parseSchoolLine(line) !== null).map(({ name, typeLine, lines }) => {
    const school = parseSchoolLine(typeLine) ?? { school: 'abjuration', level: 0, ritual: false };
    const text = parseSpellText({
      name,
      lines: withCuratedRanges(
        name,
        withCuratedTables(name, lines, SRD51_CURATED_TABLES[name]),
        SRD51_CURATED_RANGES[name],
      ),
      higherLevelLabels: ['Auf höheren Graden'],
    });
    return {
      id: contentId('2014', slugify(name)),
      slug: slugify(name),
      source: SOURCE,
      edition: '2014',
      name,
      ...school,
      concentration: text.duration.startsWith('Konzentration'),
      ...text,
      classes: [],
      mechanics: SRD51_SPELL_MECHANICS[name] ?? NO_ENTRY_MECHANICS,
    };
  });
}

/** Im Anhang sind die Zustände Überschriften – bis auf Erschöpfung, die in einem Kasten steht. */
function parseConditions(document: StructuredDocument): ConditionRule[] {
  const lines = document.body(document.heading('Anhang PH-A: Zustände'));
  return parseConditionSections(lines, (line) => parseHeading(line)?.title ?? line.trim()).map((condition) => ({
    ...condition,
    id: contentId('2014', slugify(condition.name)),
    slug: slugify(condition.name),
    source: SOURCE,
    edition: '2014',
  }));
}
