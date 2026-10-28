import { describe, expect, it } from 'vitest';
import { scopeApplies } from './d20Scope';

describe('scopeApplies', () => {
  it('gilt mit leerem Geltungsbereich für jede W20-Prüfung', () => {
    expect(scopeApplies({}, { test: 'savingThrow', ability: 'wisdom' })).toBe(true);
  });

  it('gilt für Rettungswürfe nur beim passenden Attribut', () => {
    expect(
      scopeApplies({ test: 'savingThrow', ability: 'dexterity' }, { test: 'savingThrow', ability: 'wisdom' }),
    ).toBe(false);
  });

  it('gilt für Attributswürfe auch bei Fertigkeitswürfen dieses Attributs', () => {
    const scope = { test: 'abilityCheck', ability: 'dexterity' } as const;

    expect(scopeApplies(scope, { test: 'abilityCheck', ability: 'dexterity', skill: 'stealth' })).toBe(true);
  });

  it('gilt für eine Fertigkeit nicht bei anderen Fertigkeiten', () => {
    const scope = { test: 'abilityCheck', skill: 'stealth' } as const;

    expect(scopeApplies(scope, { test: 'abilityCheck', ability: 'dexterity', skill: 'acrobatics' })).toBe(false);
  });

  it('behandelt Initiative als Geschicklichkeitswurf', () => {
    expect(scopeApplies({ test: 'abilityCheck' }, { test: 'initiative' })).toBe(true);
  });

  it('wendet Initiative-Modifikatoren nicht auf andere Attributswürfe an', () => {
    expect(scopeApplies({ test: 'initiative' }, { test: 'abilityCheck', ability: 'dexterity' })).toBe(false);
  });

  it('gilt bei Angriffen mit Attribut nur für passende Angriffe', () => {
    expect(scopeApplies({ test: 'attackRoll', ability: 'strength' }, { test: 'attackRoll' })).toBe(false);
  });
});
