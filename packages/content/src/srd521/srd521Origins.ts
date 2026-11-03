import { type Background, contentId, slugify, type Species } from '@dnd/domain';
import { required } from '../structured/required';
import { runInFields } from '../structured/runInFields';
import type { StructuredDocument } from '../structured/structuredDocument';
import { abilitiesIn, metersIn, sizesIn, skillsIn } from '../text/germanTerms';
import { toMarkdown } from '../text/markdown';
import { SPECIES_HEADER_FIELDS } from './srd521Features';

const SOURCE = 'srd521';
const SECTION_LEVEL = 5;
const ENTRY_LEVEL = 6;

/** Spezies des SRD 5.2.1; ihre Kopfwerte (Kreaturentyp, Größe, Bewegungsrate) bilden die Beschreibung. */
export function parseSrd521Species(document: StructuredDocument): Species[] {
  const section = document.heading('Beschreibungen der Spezies', { level: SECTION_LEVEL });
  return document.headingsWithin(section, ENTRY_LEVEL).map((heading) => {
    const fields = runInFields(document.body(heading));
    const field = (name: string) => required(fields.get(name), `${name} ${heading.title}`);
    return {
      ...identity(heading.title),
      parent: null,
      sizes: sizesIn(field('Größe')),
      speed: required(metersIn(field('Bewegungsrate')), `Bewegungsrate ${heading.title}`),
      abilityScoreIncrease: null,
      description: toMarkdown([...SPECIES_HEADER_FIELDS].flatMap((name) => [`**${name}:** ${field(name)}`, ''])),
    };
  });
}

/** Hintergründe des SRD 5.2.1 mit Attributen, Herkunftstalent, Übungen und Ausrüstung */
export function parseSrd521Backgrounds(document: StructuredDocument): Background[] {
  const section = document.heading('Beschreibungen der Hintergründe', { level: SECTION_LEVEL });
  return document.headingsWithin(section, ENTRY_LEVEL).map((heading) => {
    const fields = runInFields(document.body(heading));
    const field = (name: string) => required(fields.get(name), `${name} ${heading.title}`);
    return {
      ...identity(heading.title),
      skillProficiencies: skillsIn(field('Fertigkeiten, in denen du geübt bist')),
      toolProficiencies: field('Übung im Umgang mit Werkzeug'),
      languages: null,
      equipment: field('Ausrüstung'),
      abilityScores: abilitiesIn(field('Attributswerte')),
      feat: field('Talent'),
      description: '',
    };
  });
}

function identity(name: string) {
  return { id: contentId('2024', slugify(name)), slug: slugify(name), source: SOURCE, edition: '2024', name } as const;
}
