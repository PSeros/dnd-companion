import { type Ability, type ClassDescription, contentId, type Feature, slugify } from '@dnd/domain';
import { parseClassTable } from '../classes/progressionTable';
import { spellcastingFields } from '../classes/spellPreparation';
import { featLevelsOf } from '../classes/featLevels';
import { subclassLevelOf } from '../classes/subclassLevel';
import { paragraphsOf } from '../structured/paragraphs';
import { required } from '../structured/required';
import { runInFields } from '../structured/runInFields';
import type { Heading, StructuredDocument } from '../structured/structuredDocument';
import { abilitiesIn, firstAbilityIn, hitDieIn, noneAsNull, skillChoiceIn } from '../text/germanTerms';
import { joinWrappedLines, toMarkdown } from '../text/markdown';
import { SRD51_CLASS_TABLE_COLUMNS } from './curatedTables';
import { SRD51_CLASSES, type Srd51ClassSpec } from './srd51Features';
import { SRD51_CLASS_RESOURCES } from './classResources';

const SOURCE = 'srd51';
const DETAIL_LEVEL = 6;

/** Klassen des SRD 5.1; die Unterklassen-Stufe ergibt sich aus den schon gelesenen Merkmalen. */
export function parseSrd51Classes(document: StructuredDocument, features: readonly Feature[]): ClassDescription[] {
  const primaryAbilities = multiclassPrerequisites(document);
  return SRD51_CLASSES.map((spec) => ({
    ...parseClass(document, spec),
    primaryAbilities: primaryAbilities.get(spec.name) ?? [],
    subclassLevel: subclassLevelOf(features, spec.key),
  }));
}

function parseClass(
  document: StructuredDocument,
  spec: Srd51ClassSpec,
): Omit<ClassDescription, 'primaryAbilities' | 'subclassLevel'> {
  const section = document.heading(spec.name, { level: 2 });
  const detail = (title: string) => document.body(document.heading(title, { within: section, level: DETAIL_LEVEL }));
  const hitPoints = runInFields(detail('Trefferpunkte'));
  const proficiencies = runInFields(detail('Übung'));
  const table = parseClassTable(document.body(section), SRD51_CLASS_TABLE_COLUMNS[spec.name]);
  const ability = spellcastingAbility(document, section);
  return {
    id: contentId('2014', slugify(spec.name)),
    slug: slugify(spec.name),
    source: SOURCE,
    edition: '2014',
    key: spec.key,
    name: spec.name,
    hitDie: required(hitDieIn(hitPoints.get('Trefferwürfel') ?? ''), `Trefferwürfel ${spec.name}`),
    savingThrows: abilitiesIn(proficiencies.get('Rettungswürfe') ?? ''),
    skillChoice: skillChoiceIn(proficiencies.get('Fertigkeiten') ?? ''),
    armorTraining: noneAsNull(proficiencies.get('Rüstungen')),
    weaponProficiencies: required(proficiencies.get('Waffen'), `Waffen ${spec.name}`),
    toolProficiencies: noneAsNull(proficiencies.get('Werkzeuge')),
    startingEquipment: toMarkdown(equipmentLines(detail('Ausrüstung'))),
    ...spellcastingFields(table, spec.key, ability),
    resources: SRD51_CLASS_RESOURCES[spec.key],
    featLevels: featLevelsOf(table),
    table,
  };
}

/** Unter der Ausrüstung folgen oft Titel und Klassentabelle. */
function equipmentLines(lines: readonly string[]): string[] {
  const end = lines.findIndex((line) => line.startsWith('|') || /^\*\*[^*]+\*\*$/.test(line));
  return lines.slice(0, end === -1 ? lines.length : end);
}

function spellcastingAbility(document: StructuredDocument, section: Heading): Ability | null {
  const heading = document
    .headingsWithin(section, DETAIL_LEVEL)
    .find((candidate) => candidate.title === 'Attribut zum Zauberwirken');
  const [first = []] = heading === undefined ? [] : paragraphsOf(document.body(heading));
  return firstAbilityIn(joinWrappedLines(first));
}

/** Die Tabelle „Klassenkombinationen: Voraussetzungen“ nennt je Klasse die Hauptattribute („Stärke: 13“). */
function multiclassPrerequisites(document: StructuredDocument): ReadonlyMap<string, readonly Ability[]> {
  const lines = document.body(document.heading('Klassenkombinationen', { level: 3 }));
  const title = lines.indexOf('**Klassenkombinationen: Voraussetzungen**');
  const rows = lines.slice(title + 1).filter((line) => line.trim() !== '');
  const table = rows.slice(
    0,
    rows.findIndex((line) => !line.startsWith('|')),
  );
  return new Map(
    table.map((line) => {
      const [, name = '', minimum = ''] = line.split('|').map((cell) => cell.trim());
      return [name, abilitiesIn(minimum)];
    }),
  );
}
