import { AFFECTED_VALUES, type AffectedValue, type DerivedSheet } from './derivedSheet';

type SheetValues = Omit<DerivedSheet, 'affectedValues'>;

const READERS: Readonly<Record<AffectedValue, (sheet: SheetValues) => unknown>> = {
  armorClass: (sheet) => sheet.armorClass,
  initiative: (sheet) => sheet.initiative,
  speed: (sheet) => [sheet.speed, sheet.otherSpeeds],
  hitPointMaximum: (sheet) => sheet.hitPoints.maximum,
  passivePerception: (sheet) => sheet.skills.perception.passive,
  spellSaveDc: (sheet) => sheet.spellcasting[0]?.saveDc,
  spellAttack: (sheet) => sheet.spellcasting[0]?.attackBonus,
};

/** Was ohne die aktiven Wirkungen anders wäre; ein Vergleich statt einer Zuordnung je Wirkungsart, die veralten kann. */
export function affectedValues(withEffects: SheetValues, withoutEffects: SheetValues): readonly AffectedValue[] {
  return AFFECTED_VALUES.filter(
    (value) => JSON.stringify(READERS[value](withEffects)) !== JSON.stringify(READERS[value](withoutEffects)),
  );
}
