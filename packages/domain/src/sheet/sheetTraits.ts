import type { EffectCondition } from '../effects/effect';
import type { EffectChange } from '../effects/effectChange';
import type { ExtraWeaponDamage, Senses, SpellHealing } from './derivedSheet';

const NATURAL_CRITICAL = 20;

/** Gibt es mehrere Sinne derselben Art, gilt der weiteste. */
export function sensesOf(changes: readonly EffectChange[]): Senses {
  return changes.reduce<Senses>(
    (senses, change) =>
      change.kind === 'sense'
        ? { ...senses, [change.sense]: Math.max(senses[change.sense] ?? 0, change.value) }
        : senses,
    {},
  );
}

export function conditionImmunitiesOf(changes: readonly EffectChange[]): EffectCondition[] {
  return [...new Set(changes.flatMap((change) => (change.kind === 'conditionImmunity' ? [change.condition] : [])))];
}

/** Ohne Merkmal trifft nur die natürliche 20 kritisch; mehrere Merkmale: die kleinste Zahl gilt. */
export function criticalRangeOf(changes: readonly EffectChange[]): number {
  return Math.min(
    NATURAL_CRITICAL,
    ...changes.flatMap((change) => (change.kind === 'criticalRange' ? [change.minimum] : [])),
  );
}

export function spellHealingOf(changes: readonly EffectChange[]): SpellHealing {
  return {
    bonuses: changes.flatMap((change) => (change.kind === 'healingBonus' ? [change.bonus] : [])),
    maximized: changes.some((change) => change.kind === 'maximumHealing'),
  };
}

export function extraWeaponDamageOf(changes: readonly EffectChange[]): ExtraWeaponDamage[] {
  return changes.flatMap((change) =>
    change.kind === 'weaponDamageDice'
      ? [
          {
            dice: change.dice,
            type: change.damageType,
            ...(change.when === undefined ? {} : { when: change.when }),
            ...(change.against === undefined ? {} : { against: change.against }),
            ...(change.onNatural20 === undefined ? {} : { onNatural20: change.onNatural20 }),
          },
        ]
      : [],
  );
}
