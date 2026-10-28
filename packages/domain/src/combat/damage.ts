export const DAMAGE_TYPES = [
  'acid',
  'bludgeoning',
  'cold',
  'fire',
  'force',
  'lightning',
  'necrotic',
  'piercing',
  'poison',
  'psychic',
  'radiant',
  'slashing',
  'thunder',
] as const;
export type DamageType = (typeof DAMAGE_TYPES)[number];

export const DAMAGE_DEFENSES = ['resistance', 'immunity', 'vulnerability'] as const;
export type DamageDefense = (typeof DAMAGE_DEFENSES)[number];

/** Pro Abwehrart die betroffenen Schadensarten; `all` = jede Schadensart (z. B. Versteinert). */
export type DamageDefenses = Readonly<Record<DamageDefense, readonly (DamageType | 'all')[]>>;

export const NO_DAMAGE_DEFENSES: DamageDefenses = { resistance: [], immunity: [], vulnerability: [] };

/**
 * Immunität verhindert den Schaden, sonst wird erst Resistenz (halbiert, abgerundet), dann Anfälligkeit
 * (verdoppelt) angewendet. Mehrere Resistenzen gegen dieselbe Schadensart zählen nur einmal.
 */
export function damageAfterDefenses(amount: number, type: DamageType, defenses: DamageDefenses): number {
  const applies = (defense: DamageDefense) => defenses[defense].some((entry) => entry === type || entry === 'all');
  if (applies('immunity')) {
    return 0;
  }
  const resisted = applies('resistance') ? Math.floor(amount / 2) : amount;
  return applies('vulnerability') ? resisted * 2 : resisted;
}
