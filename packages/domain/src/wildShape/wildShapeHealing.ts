import { healCharacter } from '../combat/characterHitPoints';
import type { CharacterState } from '../character/characterState';
import { InvalidSpellSlotError } from '../spellcasting/castSpell';
import { type ResourcePool, spendResource } from '../rest/resourcePool';
import { WildShapeError } from './wildShape';
import type { SlotHealing } from './wildShapeBoosts';

export class InvalidSlotHealingRollError extends Error {
  constructor(reason: string) {
    super(reason);
    this.name = 'InvalidSlotHealingRollError';
  }
}

export interface SlotHealingUse {
  readonly healing: SlotHealing;
  /** Zauber- oder Paktplatz */
  readonly slot: ResourcePool;
  /** Die Summe der gewürfelten W8 (je Grad einer), am Tisch oder in der App */
  readonly rolled: number;
  readonly hitPointMaximum: number;
}

/** Kampf-Tiergestalt: Der Platz ist verbraucht, die Gestalt (2014) bzw. der Charakter erhält die gewürfelten TP. */
export function healWildShapeWithSlot(state: CharacterState, use: SlotHealingUse): CharacterState {
  if (state.wildShape === null) {
    throw new WildShapeError('notTransformed');
  }
  const { slot } = use;
  if (slot.kind === 'feature') {
    throw new InvalidSpellSlotError(use.healing.name);
  }
  const { slotLevel } = slot;
  if (!Number.isInteger(use.rolled) || use.rolled < slotLevel || use.rolled > slotLevel * use.healing.die) {
    throw new InvalidSlotHealingRollError(`${slotLevel}W${use.healing.die} ergibt nicht ${use.rolled}`);
  }
  const spent = { ...state, resourcesUsed: spendResource(slot, state.resourcesUsed, 1) };
  return healCharacter(spent, use.rolled, use.hitPointMaximum);
}
