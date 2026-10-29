import { ABILITIES, type Ability, type AbilityScoreIncrease } from '@dnd/domain';
import { abilitiesIn, countIn } from '../text/germanTerms';

const EACH = /Jeder deiner Attributswerte steigt um (\d)/;
const CHOICE = /(\p{L}+) (?:andere|weitere) Attributswerte? deiner Wahl steigen (?:jeweils )?um (\d)/u;
const FIXED = /(Stärke|Geschicklichkeit|Konstitution|Intelligenz|Weisheit|Charisma)\p{L}*\s+(?:steigt\s+)?um (\d)/gu;

/**
 * Die Attributswerterhöhung eines Volkes nach SRD 5.1, z. B. „Dein Stärkewert steigt um 2 und deine Konstitution
 * um 1.“ oder „Dein Charismawert steigt um 2, zwei andere Attributswerte deiner Wahl steigen um 1.“
 */
export function abilityScoreIncreaseIn(text: string): AbilityScoreIncrease {
  const each = EACH.exec(text)?.[1];
  if (each !== undefined) {
    return { fixed: Object.fromEntries(ABILITIES.map((ability) => [ability, Number(each)])), choice: null };
  }
  const choice = CHOICE.exec(text);
  return {
    fixed: Object.fromEntries(
      [...text.matchAll(FIXED)].flatMap(([, name = '', amount]): [Ability, number][] =>
        abilitiesIn(name).map((ability) => [ability, Number(amount)]),
      ),
    ),
    choice: choice === null ? null : { count: countIn(choice[1] ?? '') ?? 1, amount: Number(choice[2]) },
  };
}
