import type { CharacterState } from '../character/characterState';
import type { Spell } from '../compendium/spell';
import { type ResourcePool, spendResource } from '../rest/resourcePool';

export interface SpellCast {
  readonly spell: Pick<Spell, 'name' | 'level' | 'concentration' | 'ritual'>;
  /** Der verbrauchte Zauber- oder Paktplatz; null bei Zaubertricks und Ritualen */
  readonly slot: ResourcePool | null;
  /** Aus dem Vorrat eines Merkmals, das diesen Zauber gewährt: Der Grad spielt dann keine Rolle. */
  readonly granted?: boolean;
  /** Ein Merkmal gewährt ihn beliebig oft: ohne Platz, auch ab Grad 1 (Schauerliche Anrufungen) */
  readonly atWill?: boolean;
}

export class InvalidSpellSlotError extends Error {
  constructor(spellName: string) {
    super(`Dieser Platz passt nicht zum Zauber: ${spellName}`);
    this.name = 'InvalidSpellSlotError';
  }
}

/**
 * Wirkt einen Zauber: Er verbraucht einen Platz mindestens seines Grades, Zaubertricks und Rituale keinen. Ein
 * Konzentrationszauber beendet die bisherige Konzentration.
 */
export function castSpell(state: CharacterState, cast: SpellCast): CharacterState {
  const { spell, slot } = cast;
  if (slot === null ? !castableWithoutSlot(cast) : cast.granted !== true && !fitsSlot(spell, slot)) {
    throw new InvalidSpellSlotError(spell.name);
  }
  return {
    ...state,
    resourcesUsed: slot === null ? state.resourcesUsed : spendResource(slot, state.resourcesUsed, 1),
    concentratingOn: spell.concentration ? spell.name : state.concentratingOn,
  };
}

function castableWithoutSlot({ spell, atWill }: SpellCast): boolean {
  return spell.level === 0 || spell.ritual || atWill === true;
}

function fitsSlot(spell: SpellCast['spell'], slot: ResourcePool): boolean {
  return slot.kind !== 'feature' && spell.level > 0 && slot.slotLevel >= spell.level;
}
