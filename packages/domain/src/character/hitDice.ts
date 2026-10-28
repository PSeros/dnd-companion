export const HIT_DICE = [6, 8, 10, 12] as const;
export type HitDie = (typeof HIT_DICE)[number];

/** Trefferwürfel einer Größe: so viele, wie der Charakter Stufen in Klassen mit diesem Würfel hat. */
export interface HitDicePool {
  readonly die: HitDie;
  readonly total: number;
}

/** Verbrauchte Trefferwürfel pro Würfelgröße */
export type HitDiceUsage = Readonly<Partial<Record<HitDie, number>>>;

export interface RegainedHitDice {
  readonly die: HitDie;
  readonly amount: number;
}

/** Gibt verbrauchte Trefferwürfel zurück, die größten zuerst. */
export function regainHitDice(
  pools: readonly HitDicePool[],
  spent: HitDiceUsage,
  amount: number,
): { readonly spent: HitDiceUsage; readonly regained: readonly RegainedHitDice[] } {
  let left = amount;
  const regained: RegainedHitDice[] = [];
  for (const { die } of [...pools].sort((a, b) => b.die - a.die)) {
    const back = Math.min(spent[die] ?? 0, left);
    if (back > 0) {
      regained.push({ die, amount: back });
      left -= back;
    }
  }
  return {
    spent: regained.reduce<HitDiceUsage>(
      (usage, { die, amount: back }) => ({ ...usage, [die]: (usage[die] ?? 0) - back }),
      spent,
    ),
    regained,
  };
}

/** Feste TP pro Stufe statt Würfeln: halber Würfel + 1 (W8 → 5). */
export function fixedHitPointsPerLevel(die: HitDie): number {
  return die / 2 + 1;
}
