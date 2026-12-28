import { ABILITIES } from '../abilities/abilityScore';
import { CHARACTER_CLASSES } from '../compendium/characterClass';
import { FEAT_CATEGORIES, FEATURE_KINDS } from '../compendium/feature';
import { MAX_SPELL_LEVEL, SPELL_SCHOOLS, SPELLCASTING_CLASSES } from '../compendium/spell';
import { validCustomItem } from '../inventory/customItem';
import type { CustomItem } from '../inventory/inventory';
import { InvalidInventoryEntryError } from '../inventory/inventoryCommands';
import type { FeatureData, HomebrewContent, SpellData } from './homebrewContent';
import { InvalidCreatureError, validHomebrewCreature } from './homebrewCreature';
import { InvalidMechanicsError, validFeatureMechanics, validSpellMechanics } from './homebrewMechanics';

const MAX_NAME_LENGTH = 80;
const MAX_SHORT_TEXT_LENGTH = 200;
const MAX_DESCRIPTION_LENGTH = 20_000;

export class InvalidHomebrewError extends Error {
  constructor(reason: string) {
    super(`Ungültiges Homebrew: ${reason}`);
    this.name = 'InvalidHomebrewError';
  }
}

/** Prüft die Regeln, die unabhängig vom Eingabeformular gelten, und schneidet Leerraum ab. */
export function validateHomebrewContent(content: HomebrewContent): HomebrewContent {
  switch (content.kind) {
    case 'spell':
      return { kind: 'spell', spell: validateSpell(content.spell) };
    case 'feature':
      return { kind: 'feature', feature: validateFeature(content.feature) };
    case 'item':
      return { kind: 'item', item: validateItem(content.item) };
    case 'creature':
      return { kind: 'creature', creature: checked(() => validHomebrewCreature(content.creature)) };
  }
}

/** Gegenstände prüft dieselbe Regel wie eigene Gegenstände im Inventar – nur mit der Homebrew-Fehlermeldung. */
function validateItem(item: CustomItem): CustomItem {
  try {
    return validCustomItem(item);
  } catch (error) {
    if (error instanceof InvalidInventoryEntryError) {
      throw new InvalidHomebrewError(error.message);
    }
    throw error;
  }
}

function validateSpell(spell: SpellData): SpellData {
  check(Number.isInteger(spell.level) && spell.level >= 0 && spell.level <= MAX_SPELL_LEVEL, 'Grad muss 0–9 sein');
  check(SPELL_SCHOOLS.includes(spell.school), 'unbekannte Schule');
  check(
    spell.classes.every((spellClass) => SPELLCASTING_CLASSES.includes(spellClass)),
    'unbekannte Klasse',
  );
  return {
    ...spell,
    name: text(spell.name, 'Name', MAX_NAME_LENGTH),
    castingTime: text(spell.castingTime, 'Zeitaufwand', MAX_SHORT_TEXT_LENGTH),
    range: text(spell.range, 'Reichweite', MAX_SHORT_TEXT_LENGTH),
    duration: text(spell.duration, 'Wirkungsdauer', MAX_SHORT_TEXT_LENGTH),
    components: { ...spell.components, material: optionalText(spell.components.material, MAX_SHORT_TEXT_LENGTH) },
    description: text(spell.description, 'Beschreibung', MAX_DESCRIPTION_LENGTH),
    higherLevels: optionalText(spell.higherLevels, MAX_DESCRIPTION_LENGTH),
    ...spellMechanics(spell),
  };
}

function validateFeature(feature: FeatureData): FeatureData {
  check(FEATURE_KINDS.includes(feature.kind), 'unbekannte Art');
  check(feature.characterClass === null || CHARACTER_CLASSES.includes(feature.characterClass), 'unbekannte Klasse');
  check(feature.featCategory === null || FEAT_CATEGORIES.includes(feature.featCategory), 'unbekannte Talentkategorie');
  check(
    feature.level === null || (Number.isInteger(feature.level) && feature.level >= 1 && feature.level <= 20),
    'Stufe muss 1–20 sein',
  );
  const increase = feature.abilityIncrease ?? [];
  check(
    increase.every((ability) => ABILITIES.includes(ability)) && new Set(increase).size === increase.length,
    'unbekanntes Attribut',
  );
  check(feature.kind === 'feat' || increase.length === 0, 'nur Talente erhöhen Attribute');
  return {
    ...feature,
    name: text(feature.name, 'Name', MAX_NAME_LENGTH),
    origin: feature.origin.trim().slice(0, MAX_NAME_LENGTH),
    prerequisite: optionalText(feature.prerequisite, MAX_SHORT_TEXT_LENGTH),
    description: text(feature.description, 'Beschreibung', MAX_DESCRIPTION_LENGTH),
    ...checked(() => validFeatureMechanics(feature)),
  };
}

function spellMechanics({ mechanics }: SpellData): Pick<SpellData, 'mechanics'> {
  return mechanics === undefined ? {} : { mechanics: checked(() => validSpellMechanics(mechanics)) };
}

/** Mechanik und Kreaturen melden ihre eigenen Fehler; hier werden sie zu Homebrew-Fehlern. */
function checked<T>(validate: () => T): T {
  try {
    return validate();
  } catch (error) {
    if (error instanceof InvalidMechanicsError || error instanceof InvalidCreatureError) {
      throw new InvalidHomebrewError(error.message);
    }
    throw error;
  }
}

function check(condition: boolean, reason: string): void {
  if (!condition) {
    throw new InvalidHomebrewError(reason);
  }
}

function text(value: string, field: string, maxLength: number): string {
  const trimmed = value.trim();
  check(trimmed.length > 0 && trimmed.length <= maxLength, `${field} muss 1–${maxLength} Zeichen lang sein`);
  return trimmed;
}

function optionalText(value: string | null, maxLength: number): string | null {
  const trimmed = value?.trim() ?? '';
  check(trimmed.length <= maxLength, `Text darf höchstens ${maxLength} Zeichen lang sein`);
  return trimmed === '' ? null : trimmed;
}
