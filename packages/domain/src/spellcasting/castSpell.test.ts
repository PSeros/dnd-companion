import { describe, expect, it } from 'vitest';
import { freshCharacterState } from '../character/characterState';
import type { ResourcePool } from '../rest/resourcePool';
import { castSpell, InvalidSpellSlotError } from './castSpell';

const slot = (slotLevel: number): ResourcePool => ({
  kind: 'spellSlot',
  id: `spellSlot:${slotLevel}`,
  slotLevel,
  maximum: 3,
  recharges: [{ on: 'longRest', amount: 'all' }],
});

const cureWounds = { name: 'Wunden heilen', level: 1, concentration: false, ritual: false };
const spiritGuardians = { name: 'Wächtergeister', level: 3, concentration: true, ritual: false };
const detectMagic = { name: 'Magie entdecken', level: 1, concentration: true, ritual: true };
const sacredFlame = { name: 'Heilige Flamme', level: 0, concentration: false, ritual: false };

const state = { ...freshCharacterState(30), resourcesUsed: { 'spellSlot:2': 1 }, concentratingOn: 'Segnen' };

describe('castSpell', () => {
  it('Given ein gewährter Vorrat, When der Zauber daraus gewirkt wird, Then ist eine Anwendung verbraucht', () => {
    const pool: ResourcePool = {
      kind: 'feature',
      id: 'grant:gabe:wunden-heilen',
      name: 'Wunden heilen',
      maximum: 1,
      recharges: [{ on: 'longRest', amount: 'all' }],
    };

    const result = castSpell(state, { spell: cureWounds, slot: pool, granted: true });

    expect(result.resourcesUsed).toEqual({ 'spellSlot:2': 1, 'grant:gabe:wunden-heilen': 1 });
  });

  it('Given ein Merkmals-Vorrat ohne Gewährung, When der Zauber daraus gewirkt wird, Then wird abgelehnt', () => {
    const pool: ResourcePool = {
      kind: 'feature',
      id: 'kampfrausch',
      name: 'Kampfrausch',
      maximum: 1,
      recharges: [{ on: 'longRest', amount: 'all' }],
    };

    expect(() => castSpell(state, { spell: cureWounds, slot: pool })).toThrow(InvalidSpellSlotError);
  });

  it('Given einen Platz höheren Grades, When ein Zauber damit gewirkt wird, Then ist ein Platz verbraucht', () => {
    const result = castSpell(state, { spell: cureWounds, slot: slot(2) });

    expect(result.resourcesUsed).toEqual({ 'spellSlot:2': 2 });
  });

  it('Given eine laufende Konzentration, When ein Konzentrationszauber gewirkt wird, Then gilt die neue', () => {
    const result = castSpell(state, { spell: spiritGuardians, slot: slot(3) });

    expect(result.concentratingOn).toBe('Wächtergeister');
  });

  it('Given eine laufende Konzentration, When ein Zauber ohne Konzentration gewirkt wird, Then bleibt sie', () => {
    const result = castSpell(state, { spell: cureWounds, slot: slot(1) });

    expect(result.concentratingOn).toBe('Segnen');
  });

  it('Given einen zu niedrigen Platz, When gewirkt wird, Then wird abgelehnt', () => {
    expect(() => castSpell(state, { spell: spiritGuardians, slot: slot(2) })).toThrow(InvalidSpellSlotError);
  });

  it('Given einen Zaubertrick, When er ohne Platz gewirkt wird, Then bleibt alles beim Alten', () => {
    const result = castSpell(state, { spell: sacredFlame, slot: null });

    expect(result).toEqual(state);
  });

  it('Given ein Ritual, When es ohne Platz gewirkt wird, Then braucht es keinen, hält aber Konzentration', () => {
    const result = castSpell(state, { spell: detectMagic, slot: null });

    expect([result.resourcesUsed, result.concentratingOn]).toEqual([{ 'spellSlot:2': 1 }, 'Magie entdecken']);
  });

  it('Given einen Zauber ab Grad 1 ohne Ritual, When er ohne Platz gewirkt werden soll, Then wird abgelehnt', () => {
    expect(() => castSpell(state, { spell: cureWounds, slot: null })).toThrow(InvalidSpellSlotError);
  });

  it('Given einen Merkmal-Pool, When damit gewirkt werden soll, Then wird abgelehnt', () => {
    const rage: ResourcePool = { kind: 'feature', id: 'rage', name: 'Kampfrausch', maximum: 2, recharges: [] };

    expect(() => castSpell(state, { spell: cureWounds, slot: rage })).toThrow(InvalidSpellSlotError);
  });
});
