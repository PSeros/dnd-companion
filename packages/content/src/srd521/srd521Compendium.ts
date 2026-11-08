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
import { parseSchoolLineWithClasses } from '../spells/schoolLine';
import { parseSpellText } from '../spells/spellText';
import { withCuratedRanges } from '../structured/curatedTables';
import { parseHeading, StructuredDocument } from '../structured/structuredDocument';
import { typedSections } from '../structured/typedSections';
import { SRD521_CURATED_RANGES } from './curatedTables';
import { SRD521_SPELL_MECHANICS } from './spellMechanics';
import { parseSrd521Classes } from './srd521Classes';
import { parseSrd521Features } from './srd521Features';
import { parseSrd521Items } from './srd521Items';
import { parseSrd521Monsters } from './srd521Monsters';
import { parseSrd521Backgrounds, parseSrd521Species } from './srd521Origins';

export interface Srd521Compendium {
  readonly spells: readonly Spell[];
  readonly conditions: readonly ConditionRule[];
  readonly features: readonly Feature[];
  readonly classes: readonly ClassDescription[];
  readonly species: readonly Species[];
  readonly backgrounds: readonly Background[];
  readonly items: readonly Item[];
  readonly monsters: readonly Monster[];
}

const SOURCE = 'srd521';
const EDITION = '2024';

/** Baut das Kompendium aus dem strukturierten Text des offiziellen deutschen SRD 5.2.1 (Regelversion 2024). */
export function buildSrd521Compendium(sourceText: string): Srd521Compendium {
  const document = new StructuredDocument(sourceText);
  const features = toFeatures(parseSrd521Features(document), SOURCE, EDITION);
  return {
    spells: parseSpells(document),
    conditions: parseConditions(document),
    features,
    classes: parseSrd521Classes(document, features),
    species: parseSrd521Species(document),
    backgrounds: parseSrd521Backgrounds(document),
    items: parseSrd521Items(document),
    monsters: parseSrd521Monsters(document),
  };
}

const HIGHER_LEVEL_LABELS = ['Verwenden von Zauberplätzen höheren Grades', 'Zaubertrick-Aufwertung'];

/** 2024 steht die Klassenliste in der Schulzeile, das Ritual im Zeitaufwand („1 Minute oder Ritual“). */
function parseSpells(document: StructuredDocument): Spell[] {
  const section = document.heading('Beschreibungen der Zauber', { level: 3 });
  return typedSections(document, section, (line) => parseSchoolLineWithClasses(line) !== null).map(
    ({ name, typeLine, lines }): Spell => {
      const { school, level, classes } = parseSchoolLineWithClasses(typeLine) ?? {
        school: 'abjuration',
        level: 0,
        classes: [],
      };
      const text = parseSpellText({
        name,
        lines: withCuratedRanges(name, lines, SRD521_CURATED_RANGES[name]),
        higherLevelLabels: HIGHER_LEVEL_LABELS,
      });
      return {
        ...spellIdentity(name),
        level,
        school,
        ritual: text.castingTime.includes('Ritual'),
        concentration: text.duration.startsWith('Konzentration'),
        ...text,
        classes,
        mechanics: SRD521_SPELL_MECHANICS[name] ?? NO_ENTRY_MECHANICS,
      };
    },
  );
}

function spellIdentity(name: string): Pick<Spell, 'id' | 'slug' | 'source' | 'edition' | 'name'> {
  return { id: contentId('2024', slugify(name)), slug: slugify(name), source: SOURCE, edition: EDITION, name };
}

const CONDITION_TITLE = /^(.+) \(Zustand\)$/;

/** Im Regelglossar heißen Zustände „Betäubt (Zustand)“; jeder Eintrag endet vor der nächsten Überschrift. */
function parseConditions(document: StructuredDocument): ConditionRule[] {
  const lines = document.body(document.heading('Regelglossar', { level: 2 }));
  return parseConditionSections(
    lines,
    (line) => CONDITION_TITLE.exec(parseHeading(line)?.title ?? '')?.[1] ?? null,
    (line) => parseHeading(line) !== null,
  ).map((condition) => ({
    ...condition,
    id: contentId('2024', slugify(condition.name)),
    slug: slugify(condition.name),
    source: SOURCE,
    edition: EDITION,
  }));
}
