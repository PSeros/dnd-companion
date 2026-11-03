import { type Background, contentId, slugify } from '@dnd/domain';
import { required } from '../structured/required';
import { introOf, runInFields } from '../structured/runInFields';
import type { Heading, StructuredDocument } from '../structured/structuredDocument';
import { skillsIn } from '../text/germanTerms';
import { toMarkdown } from '../text/markdown';

const SOURCE = 'srd51';
const BACKGROUND_LEVEL = 4;
const DETAIL_LEVEL = 6;
const CHARACTERISTICS = 'Empfohlene Merkmale';
/** Die Würfeltabellen der empfohlenen Merkmale in ihrer Reihenfolge im Regelwerk */
const CHARACTERISTIC_TABLES = ['Persönlichkeitsmerkmal', 'Ideal', 'Bindung', 'Makel'];

/** Hintergründe des SRD 5.1; ihr Merkmal („Merkmal: …“) ist eine eigene Fähigkeit. */
export function parseSrd51Backgrounds(document: StructuredDocument): Background[] {
  const section = document.heading('Hintergründe', { level: 3 });
  return document.headingsWithin(section, BACKGROUND_LEVEL).map((heading) => background(document, heading));
}

function background(document: StructuredDocument, heading: Heading): Background {
  const details = document.headingsWithin(heading, DETAIL_LEVEL);
  const lines = document.body(heading, details[0]?.line);
  const fields = runInFields(lines);
  const characteristics = details.find((detail) => detail.title === CHARACTERISTICS);
  return {
    id: contentId('2014', slugify(heading.title)),
    slug: slugify(heading.title),
    source: SOURCE,
    edition: '2014',
    name: heading.title,
    skillProficiencies: skillsIn(required(fields.get('Fertigkeiten, in denen du geübt bist'), heading.title)),
    toolProficiencies: fields.get('Werkzeuge') ?? null,
    languages: fields.get('Sprachen') ?? null,
    equipment: required(fields.get('Ausrüstung'), `Ausrüstung ${heading.title}`),
    abilityScores: [],
    feat: null,
    description: toMarkdown([
      ...introOf(lines),
      ...(characteristics === undefined
        ? []
        : [`**${CHARACTERISTICS}**`, '', ...splitCharacteristicTables(document.body(characteristics))]),
    ]),
  };
}

/**
 * Der Extraktor klebt die Tabellen für Persönlichkeitsmerkmal, Ideal, Bindung und Makel zu einer zusammen; jede
 * neue Tabelle beginnt wieder bei 1 und bekommt ihren Kopf zurück.
 */
function splitCharacteristicTables(lines: readonly string[]): string[] {
  const rows = lines.filter((line) => line.startsWith('|') && !/^\| (W\d+|---) \|/.test(line));
  const tables: string[][] = [];
  for (const row of rows) {
    if (row.startsWith('| 1 |') || tables.length === 0) {
      tables.push([]);
    }
    tables.at(-1)?.push(row);
  }
  const text = lines.filter((line) => !line.startsWith('|'));
  return [
    ...text,
    ...tables.flatMap((table, index) => [
      `| W${table.length} | ${CHARACTERISTIC_TABLES[index] ?? ''} |`,
      '| --- | --- |',
      ...table,
      '',
    ]),
  ];
}
