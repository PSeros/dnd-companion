import {
  castSpell,
  type CharacterState,
  type EffectChange,
  type EntryResolver,
  findEntry,
  InvalidItemToggleError,
  type Inventory,
  type InventoryEntryId,
  type PowerContext,
  type PowerRequest,
  type PowerUsage,
  powerUsage,
  rechargeItems,
  type RestKind,
  type Spell,
  switchItemToggle,
  useItemPower,
  WildShapeError,
} from '@dnd/domain';

/** Was Gegenstände für eine Änderung am Spielstand brauchen */
export interface ItemContext {
  /** Das Inventar vor der Änderung: Kosten und Beträge hängen am Stand vor dem Benutzen. */
  readonly inventory: Inventory;
  readonly resolveItem: EntryResolver;
  /** Zauber der Regelversion nach Namen; Gegenstände nennen ihre Zauber beim Namen. */
  readonly spellNamed: (name: string) => Spell | null;
}

/** Ein eingetippter Wurf für einen Gegenstand, der gewürfelt auflädt (Morgengrauen: 1W6+4) */
export interface ItemRechargeRoll {
  readonly entryId: InventoryEntryId;
  readonly rolled: number;
}

export interface ItemToggleRequest {
  readonly entryId: InventoryEntryId;
  readonly toggleIndex: number;
}

/** Wirft, wenn die Eigenschaft gerade nicht nutzbar ist. */
export function powerUsageOf(request: PowerRequest, context: ItemContext): PowerUsage {
  return powerUsage(context.inventory, request, powerContextOf(context));
}

/** Der Zauber einer Eigenschaft; null, wenn sie keinen wirkt oder er im Kompendium fehlt (dann zählen nur die Kosten) */
export function powerSpellOf(usage: PowerUsage, context: ItemContext): Spell | null {
  const { effect } = usage.power;
  return effect.kind === 'spell' ? context.spellNamed(effect.spell) : null;
}

/** Zauber aus Gegenständen brauchen keinen Platz, halten aber die Konzentration wie jeder andere. */
export function stateAfterItemUse(
  state: CharacterState,
  request: PowerRequest,
  context: ItemContext & { readonly castingBlocked: boolean },
): CharacterState {
  const usage = powerUsageOf(request, context);
  if (usage.power.effect.kind === 'spell' && context.castingBlocked) {
    throw new WildShapeError('noSpellcasting');
  }
  const spell = powerSpellOf(usage, context);
  return spell === null ? state : castSpell(state, { spell, slot: null, atWill: true });
}

export function stateAfterItemToggle(
  state: CharacterState,
  request: ItemToggleRequest,
  context: ItemContext & { readonly characterId: string },
): CharacterState {
  const entry = findEntry(context.inventory, request.entryId);
  const item = context.resolveItem(entry);
  if (item === null) {
    throw new InvalidItemToggleError(request.toggleIndex);
  }
  return switchItemToggle(state, { entry, item, toggleIndex: request.toggleIndex, anchorId: context.characterId });
}

export function inventoryAfterItemUse(request: PowerRequest, context: ItemContext): Inventory {
  return useItemPower(context.inventory, request, powerContextOf(context));
}

export function inventoryAfterRest(
  rest: { readonly kind: RestKind; readonly recharges?: readonly ItemRechargeRoll[] },
  context: ItemContext,
): Inventory {
  const rolls = Object.fromEntries((rest.recharges ?? []).map(({ entryId, rolled }) => [entryId, rolled]));
  return rechargeItems(context.inventory, { rest: rest.kind, rolls }, context.resolveItem);
}

/** Handbücher und Leitfäden wirken dauerhaft: als eigene Anpassung unter dem Namen des Gegenstands */
export function itemAdjustmentOf(
  request: PowerRequest,
  context: ItemContext,
): { readonly name: string; readonly change: EffectChange } | null {
  const { item, power } = powerUsageOf(request, context);
  return power.effect.kind === 'adjustment' ? { name: item.name, change: power.effect.change } : null;
}

function powerContextOf(context: ItemContext): PowerContext {
  return { resolve: context.resolveItem, spellLevel: (name) => context.spellNamed(name)?.level ?? null };
}
