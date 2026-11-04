import { describe, expect, it } from 'vitest';
import { type CharacterState, freshCharacterState } from '../character/characterState';
import type { ResourcePool } from '../rest/resourcePool';
import { WildShapeError } from './wildShape';
import { healWildShapeWithSlot, InvalidSlotHealingRollError, type SlotHealingUse } from './wildShapeHealing';

const secondLevelSlot: ResourcePool = {
  kind: 'spellSlot',
  id: 'spellSlot:2',
  slotLevel: 2,
  maximum: 2,
  recharges: [{ on: 'longRest', amount: 'all' }],
};

const use = (rolled: number): SlotHealingUse => ({
  healing: { name: 'Kampf-Tiergestalt', die: 8 },
  slot: secondLevelSlot,
  rolled,
  hitPointMaximum: 30,
});

const inBear = (current: number): CharacterState => ({
  ...freshCharacterState(30),
  wildShape: { formId: 'bär', name: 'Braunbär', hitPoints: { current, maximum: 34 } },
});

describe('healWildShapeWithSlot', () => {
  it('Given ein verwundeter Bär, When ein Platz des 2. Grades mit 11 eingesetzt wird, Then heilt die Gestalt 11', () => {
    expect(healWildShapeWithSlot(inBear(10), use(11)).wildShape?.hitPoints?.current).toBe(21);
  });

  it('Given ein verwundeter Bär, When ein Platz eingesetzt wird, Then ist er verbraucht', () => {
    expect(healWildShapeWithSlot(inBear(10), use(11)).resourcesUsed).toEqual({ 'spellSlot:2': 1 });
  });

  it('Given ein Platz des 2. Grades, When 17 eingetragen wird, Then ist das mehr als 2W8 und wird abgelehnt', () => {
    expect(() => healWildShapeWithSlot(inBear(10), use(17))).toThrow(InvalidSlotHealingRollError);
  });

  it('Given die eigene Gestalt, When ein Platz eingesetzt werden soll, Then wird abgelehnt', () => {
    expect(() => healWildShapeWithSlot(freshCharacterState(30), use(8))).toThrow(WildShapeError);
  });
});
