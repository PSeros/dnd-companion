import type { ClassTable, FeatGrant, FeatLevel } from '@dnd/domain';

/** Woran die Merkmalspalte zeigt, dass eine Stufe ein Talent bringt; die epische Gabe zuerst (2024, Stufe 19) */
const GRANTS: readonly (readonly [RegExp, FeatGrant])[] = [
  [/Epische Gabe/, 'epicBoon'],
  [/Attributswerterhöhung/, 'abilityScoreImprovement'],
];

/** Die Stufen mit Attributswerterhöhung oder epischer Gabe aus der Klassentabelle */
export function featLevelsOf(table: ClassTable): FeatLevel[] {
  return table.rows.flatMap((row, index) => {
    const text = row.join(' ');
    const grant = GRANTS.find(([pattern]) => pattern.test(text))?.[1];
    return grant === undefined ? [] : [{ level: index + 1, grant }];
  });
}
