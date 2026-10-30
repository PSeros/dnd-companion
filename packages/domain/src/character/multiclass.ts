import type { Ability, AbilityScores } from '../abilities/abilityScore';
import type { CharacterClass } from '../compendium/characterClass';
import type { ClassDescription, SkillChoice } from '../compendium/classDescription';
import { SKILLS } from '../proficiency/skill';

/** Mindestwert der Hauptattribute für eine Klassenkombination */
export const MULTICLASS_MINIMUM_SCORE = 13;

/** Beim Kämpfer genügt eines seiner Hauptattribute („Stärke oder Geschicklichkeit“), sonst braucht es alle. */
const ANY_PRIMARY_ABILITY: readonly CharacterClass[] = ['fighter'];

/** Hauptattribute unter 13, an denen eine Klassenkombination scheitert; leer = Voraussetzung erfüllt */
export function missingMulticlassAbilities(
  entry: Pick<ClassDescription, 'key' | 'primaryAbilities'>,
  scores: AbilityScores,
): Ability[] {
  const missing = entry.primaryAbilities.filter((ability) => scores[ability] < MULTICLASS_MINIMUM_SCORE);
  const oneSuffices = ANY_PRIMARY_ABILITY.includes(entry.key) && missing.length < entry.primaryAbilities.length;
  return oneSuffices ? [] : missing;
}

/** Was eine weitere Klasse an Übung mitbringt (Tabelle „Übung für Klassenkombinationen“) */
interface MulticlassTraining {
  /** Waffenübung im Wortlaut der Klassentexte; null = keine */
  readonly weapons: string | null;
  /** Eine Fertigkeit: frei gewählt oder aus der Liste der Klasse */
  readonly skill: 'any' | 'classList' | null;
}

const MULTICLASS_TRAINING: Readonly<Record<CharacterClass, MulticlassTraining>> = {
  barbarian: { weapons: 'Einfache Waffen, Kriegswaffen', skill: null },
  bard: { weapons: null, skill: 'any' },
  cleric: { weapons: null, skill: null },
  druid: { weapons: null, skill: null },
  fighter: { weapons: 'Einfache Waffen, Kriegswaffen', skill: null },
  monk: { weapons: 'Einfache Waffen, Kurzschwerter', skill: null },
  paladin: { weapons: 'Einfache Waffen, Kriegswaffen', skill: null },
  ranger: { weapons: 'Einfache Waffen, Kriegswaffen', skill: 'classList' },
  rogue: { weapons: null, skill: 'classList' },
  sorcerer: { weapons: null, skill: null },
  warlock: { weapons: 'Einfache Waffen', skill: null },
  wizard: { weapons: null, skill: null },
};

/** Die Fertigkeit, die Barde, Schurke und Waldläufer als weitere Klasse mitbringen; null bei allen anderen */
export function multiclassSkillChoice(entry: Pick<ClassDescription, 'key' | 'skillChoice'>): SkillChoice | null {
  switch (MULTICLASS_TRAINING[entry.key].skill) {
    case 'any':
      return { count: 1, options: SKILLS };
    case 'classList':
      return { count: 1, options: entry.skillChoice.options };
    case null:
      return null;
  }
}

/** Die Waffenübung einer weiteren Klasse; die volle Übung gibt es nur mit der ersten Klasse. */
export function multiclassWeaponTraining(key: CharacterClass): string | null {
  return MULTICLASS_TRAINING[key].weapons;
}
