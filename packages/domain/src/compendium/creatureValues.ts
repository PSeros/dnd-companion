import { parseDiceExpression } from '../dice/diceExpression';
import type { CreatureSize } from './creatureSize';

/** Der Trefferwürfel einer Kreatur hängt an ihrer Größe, in beiden Regelversionen gleich. */
export const CREATURE_HIT_DIE: Readonly<Record<CreatureSize, number>> = {
  tiny: 4,
  small: 6,
  medium: 8,
  large: 10,
  huge: 12,
  gargantuan: 20,
};

/** Der abgerundete Durchschnitt wie im Regelwerk: „2W8+5“ → 14; null, wenn der Text kein Würfelausdruck ist */
export function averageOfDice(text: string): number | null {
  try {
    const { terms } = parseDiceExpression(text);
    return Math.floor(
      terms.reduce(
        (sum, term) => sum + (term.kind === 'modifier' ? term.value : (term.sign * term.count * (term.sides + 1)) / 2),
        0,
      ),
    );
  } catch {
    return null;
  }
}
