import { type CharacterClass, type ClassDescription, contentId, type Feature, slugify } from '@dnd/domain';
import { type CoreTrait, coreTraitsOf, FIRST_CORE_TRAIT } from '../classes/coreTraitsTable';
import { parseClassTable, progressionOf } from '../classes/progressionTable';
import { subclassLevelOf } from '../classes/subclassLevel';
import { required } from '../structured/required';
import { runInFields, withoutCrossReferences } from '../structured/runInFields';
import type { StructuredDocument } from '../structured/structuredDocument';
import { abilitiesIn, firstAbilityIn, hitDieIn, noneAsNull, skillChoiceIn } from '../text/germanTerms';
import { SRD521_CLASSES } from './srd521Features';

const SOURCE = 'srd521';

/** Klassen des SRD 5.2.1 aus ihrer Tabelle „Hauptmerkmale“ und der Klassentabelle */
export function parseSrd521Classes(document: StructuredDocument, features: readonly Feature[]): ClassDescription[] {
  return SRD521_CLASSES.map((spec) => ({
    ...parseClass(document, spec),
    subclassLevel: subclassLevelOf(features, spec.key),
  }));
}

function parseClass(
  document: StructuredDocument,
  spec: { readonly key: CharacterClass; readonly name: string },
): Omit<ClassDescription, 'subclassLevel'> {
  const lines = document.body(document.heading(spec.name, { level: 3 }));
  const traits = coreTraitsOf(coreTraitsRows(lines));
  const trait = (name: CoreTrait) => withoutCrossReferences(required(traits.get(name), `${name} ${spec.name}`));
  const table = parseClassTable(lines);
  const ability = firstAbilityIn(runInFields(lines).get('Attribut zum Zauberwirken') ?? '');
  const progression = progressionOf(table);
  return {
    id: contentId(SOURCE, slugify(spec.name)),
    slug: slugify(spec.name),
    source: SOURCE,
    edition: '2024',
    key: spec.key,
    name: spec.name,
    hitDie: required(hitDieIn(trait('hitDie')), `Trefferpunktewürfel ${spec.name}`),
    primaryAbilities: abilitiesIn(trait('primaryAbility')),
    savingThrows: abilitiesIn(trait('savingThrows')),
    skillChoice: skillChoiceIn(trait('skills')),
    armorTraining: noneAsNull(trait('armor')),
    weaponProficiencies: trait('weapons'),
    toolProficiencies: traits.has('tools') ? trait('tools') : null,
    startingEquipment: trait('equipment'),
    spellcasting: ability === null || progression === null ? null : { ability, progression },
    table,
  };
}

/** Die Tabelle beginnt mit „| Hauptattribut | …“ direkt unter der Überschrift der Klasse. */
function coreTraitsRows(lines: readonly string[]): string[] {
  const start = lines.findIndex((line) => line.startsWith(`| ${FIRST_CORE_TRAIT} |`));
  const rows = lines.slice(required(start === -1 ? null : start, `Hauptmerkmale ${FIRST_CORE_TRAIT}`));
  const end = rows.findIndex((line) => !line.startsWith('|'));
  return rows.slice(0, end === -1 ? rows.length : end);
}
