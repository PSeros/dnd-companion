import { type ClassTable, classTableValue } from '../compendium/classDescription';
import type { ClassResource, ResourceUses } from '../compendium/classResource';
import type { FeatureResource, ResourceMaximum } from '../sheet/sheetInput';

/** Die Pools einer Klasse auf ihrer Stufe; Merkmale ohne Anwendungen (noch nicht erreicht, „Unbegrenzt“) fehlen. */
export function classResourcesAt(
  resources: readonly ClassResource[],
  context: { readonly level: number; readonly table: ClassTable },
): FeatureResource[] {
  return resources.flatMap((resource) => {
    if (context.level < resource.levels.from || context.level > resource.levels.to) {
      return [];
    }
    const maximum = maximumOf(resource.uses, context);
    return maximum === null || maximum === 0
      ? []
      : [{ id: resource.id, name: resource.name, maximum, recharges: resource.recharges }];
  });
}

function maximumOf(
  uses: ResourceUses,
  context: { readonly level: number; readonly table: ClassTable },
): ResourceMaximum | null {
  switch (uses.kind) {
    case 'column':
      return classTableValue(context.table, uses.column, context.level);
    case 'steps':
      return uses.steps.findLast(([fromLevel]) => context.level >= fromLevel)?.[1] ?? null;
    case 'abilityModifier':
      return { ability: uses.ability, bonus: uses.bonus, minimum: uses.minimum };
    case 'perLevel':
      return uses.factor * context.level;
  }
}
