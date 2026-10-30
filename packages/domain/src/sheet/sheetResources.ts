import type { Ability } from '../abilities/abilityScore';
import type { HitDicePool, HitDie } from '../character/hitDice';
import { type ResourcePool, type ResourceUsage, remainingOf, usedOf } from '../rest/resourcePool';
import { pactMagicSlots, spellSlotsForCasterLevel } from '../spellcasting/spellSlots';
import type { ResourceValue } from './derivedSheet';
import type { CharacterClassLevel, FeatureResource } from './sheetInput';

export function spellSlotPools(casterLevel: number): ResourcePool[] {
  return spellSlotsForCasterLevel(casterLevel).map((maximum, index) => ({
    kind: 'spellSlot',
    id: `spellSlot:${index + 1}`,
    slotLevel: index + 1,
    maximum,
    recharges: [{ on: 'longRest', amount: 'all' }],
  }));
}

export function pactMagicPools(classes: readonly CharacterClassLevel[]): ResourcePool[] {
  const warlockLevel = classes
    .filter((characterClass) => characterClass.spellcasting?.progression === 'pact')
    .reduce((sum, characterClass) => sum + characterClass.level, 0);
  if (warlockLevel === 0) {
    return [];
  }
  const { count, slotLevel } = pactMagicSlots(warlockLevel);
  return [
    { kind: 'pactMagic', id: 'pactMagic', slotLevel, maximum: count, recharges: [{ on: 'shortRest', amount: 'all' }] },
  ];
}

export function featurePools(
  resources: readonly FeatureResource[],
  modifiers: Readonly<Record<Ability, number>>,
): ResourcePool[] {
  return resources.map(({ maximum, ...resource }) => ({
    kind: 'feature',
    ...resource,
    maximum:
      typeof maximum === 'number' ? maximum : Math.max(maximum.minimum, modifiers[maximum.ability] + maximum.bonus),
  }));
}

export function resourceValues(pools: readonly ResourcePool[], usage: ResourceUsage): ResourceValue[] {
  return pools.map((pool) => ({ pool, used: usedOf(pool, usage), remaining: remainingOf(pool, usage) }));
}

export function hitDicePools(classes: readonly CharacterClassLevel[]): HitDicePool[] {
  const totals = new Map<HitDie, number>();
  for (const { hitDie, level } of classes) {
    totals.set(hitDie, (totals.get(hitDie) ?? 0) + level);
  }
  return [...totals].map(([die, total]) => ({ die, total })).sort((a, b) => b.die - a.die);
}
